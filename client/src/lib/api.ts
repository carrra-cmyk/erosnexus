import { User, InsertUser } from "@shared/schema";

const API_BASE_URL = "/api";

// Helper function for API calls
export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(errorData.message || "An unknown error occurred.");
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return {} as T;
  }

  return response.json() as Promise<T>;
}

// --- Auth API ---

export interface AuthResponse {
  id: string;
  username: string;
}

export const authApi = {
  register: (data: InsertUser): Promise<AuthResponse> =>
    apiFetch<AuthResponse>("/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: InsertUser): Promise<AuthResponse> =>
    apiFetch<AuthResponse>("/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  logout: (): Promise<void> =>
    apiFetch<void>("/logout", {
      method: "POST",
    }),

  me: (): Promise<{ id?: string; username?: string; isAuthenticated: boolean }> =>
    apiFetch<{ id?: string; username?: string; isAuthenticated: boolean }>("/me"),
};

// --- Admin API ---

export const adminApi = {
  getUsers: () => apiFetch("/admin/users"),
  getListings: () => apiFetch("/admin/listings"),
  banUser: (id: string) => apiFetch(`/admin/users/${id}/ban`, { method: "POST" }),
  approveListing: (id: string) => apiFetch(`/admin/listings/${id}/approve`, { method: "POST" }),
};

// --- Listings API ---

export const listingsApi = {
  getAll: (filters: Record<string, string> = {}) => {
    const params = new URLSearchParams(filters).toString();
    const endpoint = params ? `/listings?${params}` : "/listings";
    return apiFetch(endpoint);
  },
  getById: (id: string) => apiFetch(`/listings/${id}`),
  create: (data: any) =>
    apiFetch("/listings", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
