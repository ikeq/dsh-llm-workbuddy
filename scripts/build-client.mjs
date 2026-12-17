import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PACKAGE_NAME = JSON.parse(await readFile(path.join(root, "package.json"), "utf8")).name;
const STYLE_PATH = "src/client/workbuddy.css";

const result = await build({
  absWorkingDir: root,
  entryPoints: ["src/client/index.ts"],
  bundle: true,
  write: false,
  outdir: "lib",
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

const jsFile = result.outputFiles.find((file) => file.path.endsWith(".js"));
if (!jsFile) throw new Error("build-client: esbuild produced no JavaScript output");
const cssText = result.outputFiles
  .filter((file) => file.path.endsWith(".css"))
  .map((file) => file.text)
  .join("\n");

const bundle = [
  "window.__ModuleLoader__.load({",
  `  id: ${JSON.stringify(PACKAGE_NAME)},`,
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

const outDir = path.join(root, "lib");
await mkdir(outDir, { recursive: true });
const outPath = path.join(outDir, "client.js");
await writeFile(outPath, bundle, "utf8");
console.log(`built lib/client.js (${Buffer.byteLength(bundle, "utf8")} bytes, css ${Buffer.byteLength(cssText, "utf8")} bytes)`);
