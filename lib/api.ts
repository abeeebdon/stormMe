import { isAuthRoute } from "@/features/auth/route-rules";
import { getAccessToken, removeAccessToken } from "@/features/auth/token";

/** Error thrown for non-2xx API responses; carries the HTTP status. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

/** Standard envelope the backend wraps every response in. */
type ApiEnvelope<T> = {
  data: {
    count: number | null;
    data: T | null;
    error: string | null;
    status: number;
    statusText: string;
    success: boolean;
  };
  message: string;
};

function isApiEnvelope<T>(body: unknown): body is ApiEnvelope<T> {
  if (typeof body !== "object" || body === null) {
    return false;
  }

  const data = (body as { data?: unknown }).data;

  if (typeof data !== "object" || data === null) {
    return false;
  }

  const inner = data as Record<string, unknown>;

  return "data" in inner && ("success" in inner || "error" in inner);
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body) headers.set("Content-Type", "application/json");

  const token = getAccessToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  if (res.status === 204) return undefined as T;

  const body = (await res.json().catch(() => null)) as
    | ApiEnvelope<T>
    | { error?: string }
    | T
    | null;

  if (res.status === 503) {
    throw new ApiError("Service unavailable. Please try again later.", 503);
  }

  if (res.status === 401) {
    removeAccessToken();

    if (
      typeof window !== "undefined" &&
      !isAuthRoute(window.location.pathname)
    ) {
      const next = `${window.location.pathname}${window.location.search}`;
      const loginUrl = new URL(
        `/login?next=${encodeURIComponent(next)}`,
        window.location.origin,
      );
      window.location.assign(loginUrl.href);
    }

    const message =
      (body as { error?: string } | null)?.error ??
      "Your session has expired. Please sign in again.";
    throw new ApiError(message, 401);
  }

  if (isApiEnvelope<T>(body)) {
    const { data, error, status, success } = body.data;

    if (!success || error) {
      throw new ApiError(error ?? "Something went wrong.", status);
    }

    return data as T;
  }

  if (!res.ok) {
    const message =
      (body as { error?: string } | null)?.error ?? "Something went wrong.";
    throw new ApiError(message, res.status);
  }

  return body as T;
}

export type ActionResult = {
  error?: string;
  success?: string;
};

export async function toActionResult(
  request: Promise<unknown>,
): Promise<ActionResult> {
  try {
    await request;
    return {};
  } catch (error) {
    if (error instanceof ApiError) {
      return { error: error.message };
    }
    throw error;
  }
}
