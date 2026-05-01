import type { UIMessage } from "ai";

export const CHAT_STORAGE_KEY = "career-resume-assistant-chat";

export function loadStoredMessages(): UIMessage[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(CHAT_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);

    return Array.isArray(parsed) ? (parsed as UIMessage[]) : [];
  } catch {
    return [];
  }
}

export function saveStoredMessages(messages: UIMessage[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
}

export function clearStoredMessages() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(CHAT_STORAGE_KEY);
}
