import { getIdToken } from "../Firebase/auth";

/**
 * This module provides a configured API client wrapper for making requests to the backend server.
 * It includes functionality to automatically attach the Firebase ID token for authenticated requests.
 */
export const apiClient = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> => {
  const baseUrl = `${import.meta.env.VITE_BACKEND_PROTOCOL}://${import.meta.env.VITE_BACKEND_HOST}:${import.meta.env.VITE_BACKEND_PORT}`;
  const token = await getIdToken();
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const responseFromFetch = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers,
  });

  const contentType = responseFromFetch.headers.get("content-type");
  const data = contentType?.includes("application/json")
    ? await responseFromFetch.json().catch(() => undefined)
    : undefined;

  if (!responseFromFetch.ok) {
    const errorMessage =
      data &&
      typeof data === "object" &&
      "error" in data &&
      typeof data.error === "string"
        ? data.error
        : `API request failed with status ${responseFromFetch.status}`;
    throw new Error(errorMessage);
  }

  return data as T;
};
