import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { watch } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "dist");
const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const STYLE_PATH = "src/ui/styles.css";

export async function buildAll() {
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  // Host and CLI run under Node and import DSH from the surrounding installation.
  // Keep all third-party imports external; bundle only this package's own modules.
  await build({
    absWorkingDir: root,
    entryPoints: { index: "src/index.ts", cli: "src/cli.ts" },
    outdir: "dist",
    bundle: true,
    format: "esm",
    platform: "node",
    target: "node22",
    packages: "external",
    charset: "utf8",
    legalComments: "none",
    logLevel: "warning",
  });

  // UI is loaded by DSH's browser module loader: wrap the CJS output and attach
  // its CSS Modules as a lazily read stylesheet (existing DSH client contract).
  const ui = await build({
    absWorkingDir: root,
    entryPoints: ["src/ui/index.ts"],
    bundle: true,
    write: false,
    outdir: "dist",
    format: "cjs",
    platform: "browser",
    target: ["es2022"],
    jsx: "automatic",
    loader: { ".module.css": "local-css" },
    external: [
      "react",
      "react/jsx-runtime",
      "react-dom",
      "@deepseek-ai/dsh-client-ui-primitives/client",
    ],
    charset: "utf8",
    minify: false,
    legalComments: "none",
    logLevel: "silent",
  });

  const jsFile = ui.outputFiles.find((file) => file.path.endsWith(".js"));
  if (!jsFile) throw new Error("build: esbuild produced no UI JavaScript output");
  const cssText = ui.outputFiles
    .filter((file) => file.path.endsWith(".css"))
    .map((file) => file.text)
    .join("\n");

  const bundle = [
    "window.__ModuleLoader__.load({",
    `  id: ${JSON.stringify(pkg.name)},`,
    "  factory: (require) => {",
    "    var module = { exports: {} };",
    "    var exports = module.exports;",
    jsFile.text,
    "    return module.exports;",
    "  },",
    `  meta: () => ({ stylesheets: { ${JSON.stringify(STYLE_PATH)}: { text: () => ${JSON.stringify(cssText)} } } }),`,
    "});",
    "",
  ].join("\n");

  const outPath = path.join(outDir, "client.js");
  await writeFile(outPath, bundle, "utf8");
  console.log(`built dist/index.js, dist/cli.js and dist/client.js (${Buffer.byteLength(bundle, "utf8")} bytes, css ${Buffer.byteLength(cssText, "utf8")} bytes)`);
}

if (process.argv.includes("--watch")) {
  await buildAll();
  let timer;
  let running = false;
  let queued = false;
  const queueBuild = () => {
    if (running) {
      queued = true;
      return;
    }
    running = true;
    clearTimeout(timer);
    timer = setTimeout(async () => {
      try {
        await buildAll();
      } catch (error) {
        console.error("build failed:", error);
      } finally {
        running = false;
        if (queued) {
          queued = false;
          queueBuild();
        }
      }
    }, 120);
  };
  const watcher = watch(path.join(root, "src"), { recursive: true }, (_event, filename) => {
    if (!filename || filename.endsWith(".tsbuildinfo")) return;
    queueBuild();
  });
  process.on("SIGINT", () => {
    watcher.close();
    process.exit(0);
  });
  console.log("watching src/ for changes; press Ctrl+C to stop");
} else {
  await buildAll();
}
