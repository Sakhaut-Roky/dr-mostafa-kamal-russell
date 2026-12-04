export const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "").trim().replace(/\/$/, "");
export const HAS_PYTHON_BACKEND = Boolean(API_BASE);

const TOKEN_STORAGE_KEY = "russell-admin-jwt";

export interface AdminProfile {
  id: number;
  name: string;
  email: string;
  role: "super_admin" | "editor" | string;
  created_at: string;
}

export interface NewsletterSubscriber {
  id: number;
  name: string;
  email: string;
  edition: string;
  subscribed_at: string;
}

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export async function backendFetch<T>(
  path: string,
  options: RequestInit = {},
  withAuth = false
): Promise<T> {
  if (!API_BASE) {
    throw new Error("Python backend URL (NEXT_PUBLIC_API_URL) is not configured.");
  }
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (withAuth) {
    const token = getAdminToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const errBody = await res.json();
      detail = errBody.detail || errBody.error || detail;
    } catch {
      // keep fallback detail
    }
    throw new Error(detail);
  }

  const text = await res.text();
  return (text ? JSON.parse(text) : {}) as T;
}

export async function uploadImageToBackend(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const data = await backendFetch<{ url: string }>(
    "/api/upload",
    { method: "POST", body: formData },
    true
  );
  return data.url;
}

export async function downloadSubscribersCsvFromBackend(): Promise<void> {
  if (!API_BASE) return;
  const token = getAdminToken();
  const res = await fetch(`${API_BASE}/api/newsletter/export.csv`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error("Unable to export subscribers CSV");
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "russell-newsletter-subscribers.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
