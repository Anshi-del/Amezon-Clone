const STORAGE_KEY = "amazon-clone-session-id";

function generateSessionId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getSessionId() {
  const existing = localStorage.getItem(STORAGE_KEY);

  if (existing) {
    return existing;
  }

  const next = generateSessionId();
  localStorage.setItem(STORAGE_KEY, next);
  return next;
}
