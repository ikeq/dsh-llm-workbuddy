import { isWorkBuddyProvider, directWorkBuddyProvider } from "../shared/provider.ts";

// Replay metadata belongs to the WorkBuddy outbound protocol, not to DSH wiring.
// These functions never mutate durable session state; they return request-only copies.
export function interruptedToolTailAssistantIndex(messages: any[]): number {
  let tailIndex = messages.length - 1;
  while (tailIndex >= 0 && messages[tailIndex]?.role === "system") tailIndex -= 1;
  if (tailIndex < 0) return -1;
  const tail = messages[tailIndex];
  if (tail?.role !== "user" || !Array.isArray(tail.content)) return -1;
  if (!tail.content.some((block: any) => block?.type === "tool-result" && block.isError === true)) return -1;
  for (let index = tailIndex - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message?.role !== "assistant") continue;
    return Array.isArray(message.content) && message.content.some((block: any) => block?.type === "tool-call") ? index : -1;
  }
  return -1;
}

/**
 * Make WorkBuddy replay metadata safe across direct and wrapped provider ids.
 * The returned messages are request-only copies; durable session history is
 * never rewritten. An interrupted tool result deliberately loses only the
 * preceding assistant replayState so the model receives ordinary history.
 */
export function normalizeWorkBuddyReplay(options: any): any {
  if (!Array.isArray(options?.messages)) return options;
  const currentProvider = options.provider;
  if (!isWorkBuddyProvider(currentProvider)) return options;
  const interruptedIndex = interruptedToolTailAssistantIndex(options.messages);
  let changed = false;
  const messages = options.messages.map((message: any, index: number) => {
    const source = message?.source;
    const state = source?.replayState;
    if (message?.role !== "assistant" || !source || state?.kind !== "pi-ai" || state?.version !== 1) return message;

    let nextSource = source;
    const sourceProvider = source.provider;
    const replayProvider = state.provider;
    if (isWorkBuddyProvider(sourceProvider) && isWorkBuddyProvider(replayProvider)) {
      const canonical = directWorkBuddyProvider(replayProvider)
        ?? directWorkBuddyProvider(sourceProvider)
        ?? directWorkBuddyProvider(currentProvider);
      if (canonical && (sourceProvider !== canonical || replayProvider !== canonical)) {
        nextSource = {
          ...nextSource,
          provider: canonical,
          replayState: { ...state, provider: canonical },
        };
      }
    }

    if (index === interruptedIndex && nextSource.replayState !== undefined) {
      const { replayState: _ignored, ...withoutReplay } = nextSource;
      nextSource = withoutReplay;
    }
    if (nextSource === source) return message;
    changed = true;
    return { ...message, source: nextSource };
  });
  return changed ? { ...options, messages } : options;
}

// The rc.6 pi-ai adapter rejects replay metadata it does not understand. A
// newer DSH may persist a v2 envelope, so let old adapters use the durable
// message content as provider-neutral history instead of failing the request.
export function stripUnsupportedReplay(options: any): any {
  if (!Array.isArray(options?.messages)) return options;
  let changed = false;
  const messages = options.messages.map((message: any) => {
    const source = message?.source;
    const state = source?.replayState;
    if (state === undefined || (state?.kind === "pi-ai" && state?.version === 1)) return message;
    changed = true;
    const { replayState: _ignored, ...sourceWithoutReplay } = source;
    return { ...message, source: sourceWithoutReplay };
  });
  return changed ? { ...options, messages } : options;
}

export function prepareWorkBuddyOptions(options: any, legacyReplay = true): any {
  const normalized = normalizeWorkBuddyReplay(options);
  return legacyReplay ? stripUnsupportedReplay(normalized) : normalized;
}
