import { useEffect, useRef, useState } from "react";
import { Button, Checkbox, DisclosureRow, IconDataOutlineRegular, Input } from "@deepseek-ai/dsh-client-ui-primitives/client";
import { ConfirmDialog, type ConfirmRequest } from "../controls.tsx";
import { AUTH_ROUTE, errorMessage, request } from "../api.ts";
import type { WorkBuddyTranslate } from "../labels.ts";
import type { DiscoverModelsResponse, ModelOverride, ModelsResponse } from "../../shared/api.ts";
import base from "../base.module.css";
import css from "../models.module.css";

interface ModelDraft extends ModelOverride {
  key: string;
  reasoningText?: string;
  reasoningError?: boolean;
}

interface CandidateModel {
  id: string;
  name?: string;
  contextWindow?: number;
  maxTokens?: number;
}

interface ModelFeedback {
  text: string;
  error: boolean;
}

let nextDraftKey = 0;

function createDraft(model: ModelOverride): ModelDraft {
  const key = `model-${++nextDraftKey}`;
  return {
    ...model,
    key,
    ...(model.reasoningEfforts !== undefined ? { reasoningText: JSON.stringify(model.reasoningEfforts) } : {}),
  };
}

function cleanModel(draft: ModelDraft): ModelOverride {
  const { key: _key, reasoningText: _text, reasoningError: _error, ...model } = draft;
  return model;
}

export function ModelEditor({ t }: { t: WorkBuddyTranslate }) {
  const [models, setModels] = useState<ModelDraft[] | null>(null);
  const [revision, setRevision] = useState<number | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<ModelFeedback | null>(null);
  const [candidates, setCandidates] = useState<CandidateModel[]>([]);
  const [selectedCandidates, setSelectedCandidates] = useState<Set<string>>(() => new Set());
  const [focusKey, setFocusKey] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<ConfirmRequest | null>(null);
  const [reasoningOpen, setReasoningOpen] = useState<Set<string>>(() => new Set());
  const rootRef = useRef<HTMLElement>(null);

  const say = (text: string, error = false) => {
    setFeedback(text ? { text, error } : null);
  };

  useEffect(() => {
    let disposed = false;
    fetch(`${AUTH_ROUTE}/models`, { cache: "no-store" })
      .then((response) => response.json() as Promise<ModelsResponse>)
      .then((state) => {
        if (disposed) return;
        if (!state.ok) throw new Error(state.message || t("message.loadModelsFailed"));
        setModels(state.models ? state.models.map(createDraft) : null);
        setRevision(state.revision);
      })
      .catch((error: unknown) => {
        if (!disposed) say(errorMessage(error, t("message.loadModelsFailed")), true);
      });
    return () => { disposed = true; };
  }, []);

  useEffect(() => {
    if (!focusKey) return;
    const input = rootRef.current?.querySelector<HTMLInputElement>(`[data-model-key="${focusKey}"] input[data-field="id"]`);
    input?.focus();
    setFocusKey(null);
  }, [focusKey, models]);

  const updateModel = (key: string, patch: Partial<ModelDraft>) => {
    setModels((prev) => prev ? prev.map((model) => model.key === key ? { ...model, ...patch } : model) : prev);
  };

  const addModel = () => {
    if (busy) return;
    const draft: ModelDraft = { key: `model-${++nextDraftKey}`, id: "", name: "" };
    setModels((prev) => [...(prev ?? []), draft]);
    setFocusKey(draft.key);
  };

  const removeModel = (key: string) => {
    setModels((prev) => prev ? prev.filter((model) => model.key !== key) : prev);
  };

  const removeDraft = (key: string) => {
    removeModel(key);
    setReasoningOpen((prev) => {
      if (!prev.has(key)) return prev;
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
  };

  const updateReasoning = (key: string, text: string) => {
    try {
      const value = JSON.parse(text) as unknown;
      if (value !== false && (!value || typeof value !== "object" || Array.isArray(value))) throw new Error("invalid");
      updateModel(key, { reasoningText: text, reasoningEfforts: value, reasoningError: false });
      say("");
    } catch {
      updateModel(key, { reasoningText: text, reasoningError: true });
      say(t("message.invalidReasoning"), true);
    }
  };

  const discover = async () => {
    if (busy) return;
    setBusy(true);
    say(t("message.fetchingModels"));
    try {
      const result = await request<DiscoverModelsResponse>("models", { action: "discover" });
      const choices = (result.models ?? []).filter((model) => !models?.some((existing) => existing.id === model.id));
      setCandidates(choices);
      setSelectedCandidates(new Set());
      if (!choices.length) {
        say(t("message.noNewModels"));
        return;
      }
      say(t("message.discoveredModels", { count: result.models.length }));
    } catch (error) {
      say(errorMessage(error, t("message.fetchModelsFailed")), true);
    } finally {
      setBusy(false);
    }
  };

  const addSelected = () => {
    if (!selectedCandidates.size) return;
    const choices = candidates
      .filter((model) => selectedCandidates.has(model.id))
      .map((model) => createDraft({ ...model }));
    setModels((prev) => [...(prev ?? []), ...choices]);
    setCandidates([]);
    setSelectedCandidates(new Set());
  };

  const save = async () => {
    if (busy || models === null) return;
    if (models.some((model) => model.reasoningError)) {
      say(t("message.fixReasoning"), true);
      return;
    }
    if (models.some((model) => !model.id
      || !Number.isSafeInteger(model.contextWindow ?? 1)
      || !Number.isSafeInteger(model.maxTokens ?? 1))) {
      say(t("message.invalidModel"), true);
      return;
    }
    setBusy(true);
    try {
      const result = await request<ModelsResponse>("models", {
        action: "save",
        models: models.map(cleanModel),
        revision,
      });
      setRevision(result.revision);
      say(t("message.modelsSaved"));
    } catch (error) {
      say(errorMessage(error, t("message.saveModelsFailed")), true);
    } finally {
      setBusy(false);
    }
  };

  const reset = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const result = await request<ModelsResponse>("models", { action: "reset", revision });
      setModels(null);
      setRevision(result.revision);
      setCandidates([]);
      setSelectedCandidates(new Set());
      say(t("message.catalogRestored"));
    } catch (error) {
      say(errorMessage(error, t("message.restoreFailed")), true);
    } finally {
      setBusy(false);
    }
  };
  const confirmReset = () => {
    if (busy) return;
    setConfirm({
      message: t("message.resetCatalogConfirm"),
      confirmLabel: t("confirm.restore"),
      onConfirm: () => { void reset(); },
    });
  };

  return (
    <section ref={rootRef} className={base.card}>
      <div className={base.heading}>
        <strong className={base.headingTitle}>{t("models.heading")}</strong>
      </div>

      <div className={css.actions}>
        <Button type="button" variant="outline" size="md" disabled={busy} onClick={() => { void discover(); }}>
          {t("action.discoverModels")}
        </Button>
        <Button type="button" variant="outline" size="md" disabled={busy} onClick={addModel}>
          {t("action.addModel")}
        </Button>
      </div>

      <div className={css.list}>
        {models === null
          ? <p className={css.emptyHint}>{t("models.emptyHint")}</p>
          : models.map((model, index) => (
            <div key={model.key} data-model-key={model.key} className={`${base.inset} ${css.modelCard}`}>
              <div className={css.modelHeader}>
                <strong>
                  {t("models.cardTitle", { index: String(index + 1).padStart(2, "0") })}
                </strong>
                <Button
                  variant="outline"
                  size="sm"
                  className={css.dangerButton}
                  disabled={busy}
                  onClick={() => { removeDraft(model.key); }}
                >
                  {t("action.delete")}
                </Button>
              </div>
              <div className={css.modelFields}>
                <label className={css.modelField}>
                  <span>{t("models.id")}</span>
                  <Input
                    className={css.input}
                    data-field="id"
                    type="text"
                    value={model.id ?? ""}
                    title={t("models.id")}
                    aria-label={t("models.id")}
                    disabled={busy}
                    onChange={(event) => { updateModel(model.key, { id: event.target.value.trim() }); }}
                  />
                </label>
                <label className={css.modelField}>
                  <span>{t("models.name")}</span>
                  <Input
                    className={css.input}
                    data-field="name"
                    type="text"
                    value={model.name ?? ""}
                    title={t("models.name")}
                    aria-label={t("models.name")}
                    disabled={busy}
                    onChange={(event) => { updateModel(model.key, { name: event.target.value }); }}
                  />
                </label>
                <label className={css.modelField}>
                  <span>{t("models.contextWindow")}</span>
                  <Input
                    className={css.input}
                    data-field="contextWindow"
                    type="number"
                    value={model.contextWindow === undefined ? "" : String(model.contextWindow)}
                    title={t("models.contextWindow")}
                    aria-label={t("models.contextWindow")}
                    disabled={busy}
                    onChange={(event) => {
                      const value = event.target.value;
                      updateModel(model.key, { contextWindow: value ? Number(value) : undefined });
                    }}
                  />
                </label>
                <label className={css.modelField}>
                  <span>{t("models.maxTokens")}</span>
                  <Input
                    className={css.input}
                    data-field="maxTokens"
                    type="number"
                    value={model.maxTokens === undefined ? "" : String(model.maxTokens)}
                    title={t("models.maxTokens")}
                    aria-label={t("models.maxTokens")}
                    disabled={busy}
                    onChange={(event) => {
                      const value = event.target.value;
                      updateModel(model.key, { maxTokens: value ? Number(value) : undefined });
                    }}
                  />
                </label>
                <div className={css.imagesField}>
                  <Checkbox
                    checked={model.input?.includes("image") === true}
                    disabled={busy}
                    label={t("models.images")}
                    onChange={(next) => { updateModel(model.key, { input: next ? ["text", "image"] : ["text"] }); }}
                  />
                </div>
              </div>
              {model.reasoningEfforts !== undefined && (
                <div className={css.reasoning}>
                  <DisclosureRow
                    icon={<IconDataOutlineRegular size={14} />}
                    title={t("models.reasoningSummary")}
                    open={reasoningOpen.has(model.key)}
                    expandable
                    expandOnRowClick
                    previewChevron
                    onToggle={() => {
                      setReasoningOpen((prev) => {
                        const next = new Set(prev);
                        if (next.has(model.key)) next.delete(model.key);
                        else next.add(model.key);
                        return next;
                      });
                    }}
                  >
                    <textarea
                      className={`${base.textarea} ${css.reasoningTextarea}`}
                      aria-label={t("models.reasoningAria", { id: model.id })}
                      value={model.reasoningText ?? JSON.stringify(model.reasoningEfforts)}
                      disabled={busy}
                      onChange={(event) => { updateReasoning(model.key, event.target.value); }}
                    />
                  </DisclosureRow>
                </div>
              )}
            </div>
          ))}
      </div>

      {candidates.length > 0 && (
        <div className={css.candidates}>
          <div className={css.candidateList}>
            {candidates.map((model) => (
              <Checkbox
                key={model.id}
                className={css.candidate}
                checked={selectedCandidates.has(model.id)}
                label={`${model.name || model.id} (${model.id})`}
                disabled={busy}
                onChange={(next) => {
                  setSelectedCandidates((prev) => {
                    const updated = new Set(prev);
                    if (next) updated.add(model.id);
                    else updated.delete(model.id);
                    return updated;
                  });
                }}
              />
            ))}
          </div>
          <Button type="button" variant="outline" size="md" disabled={busy} onClick={addSelected}>
            {t("action.addSelectedModels")}
          </Button>
        </div>
      )}

      <div className={css.saveRow}>
        <Button variant="outline"  disabled={busy} onClick={confirmReset}>
          {t("action.resetCatalog")}
        </Button>
        <Button
          type="button"
          variant="primary"
          disabled={busy || models === null}
          onClick={() => { void save(); }}
        >
          {t("action.saveModels")}
        </Button>
      </div>

      {feedback?.text
        ? (
          <div className={`${base.status} ${feedback.error ? base.statusDanger : ""}`} role="status" aria-live="polite">
            {feedback.text}
          </div>
        )
        : null}
      <ConfirmDialog t={t} request={confirm} onClose={() => { setConfirm(null); }} />
    </section>
  );
}
