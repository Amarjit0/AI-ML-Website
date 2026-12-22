/** Opens the assistant panel from anywhere on the page, optionally asking a question. */
export const OPEN_ASSISTANT_EVENT = "assistant:open";

export type OpenAssistantDetail = { prompt?: string };

export function openAssistant(detail: OpenAssistantDetail = {}) {
  window.dispatchEvent(new CustomEvent<OpenAssistantDetail>(OPEN_ASSISTANT_EVENT, { detail }));
}
