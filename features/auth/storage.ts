export type AuthFlow = "register" | "reset";

const AUTH_FLOW_KEY = "stormme-auth-flow";
const PENDING_EMAIL_KEY = "stormme-pending-email";

export function setAuthFlow(flow: AuthFlow) {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.setItem(AUTH_FLOW_KEY, flow);
}

export function getAuthFlow(): AuthFlow | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = window.sessionStorage.getItem(AUTH_FLOW_KEY);

  return value === "register" || value === "reset" ? value : null;
}

export function clearAuthFlow() {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(AUTH_FLOW_KEY);
}

export function setPendingEmail(email: string) {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.setItem(PENDING_EMAIL_KEY, email);
}

export function getPendingEmail(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.sessionStorage.getItem(PENDING_EMAIL_KEY);
}

export function clearPendingEmail() {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(PENDING_EMAIL_KEY);
}

const PENDING_CODE_KEY = "stormme-pending-code";

export function setPendingCode(code: string) {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.setItem(PENDING_CODE_KEY, code);
}

export function getPendingCode(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.sessionStorage.getItem(PENDING_CODE_KEY);
}

export function clearPendingCode() {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(PENDING_CODE_KEY);
}
