import { apiClient } from "@/lib/axios";

/**
 * Centralized API service helper.
 * Add feature-specific service modules (e.g., contact.service.ts) once backend
 * endpoints are defined. No fake endpoints are included here.
 */
export async function fetchResource<T>(url: string): Promise<T> {
  const response = await apiClient.get<T>(url);
  return response.data;
}

export async function postResource<TResponse, TPayload>(
  url: string,
  payload: TPayload
): Promise<TResponse> {
  const response = await apiClient.post<TResponse>(url, payload);
  return response.data;
}
