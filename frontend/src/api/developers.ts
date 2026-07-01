import apiClient from "./client";
import type { Developer } from "../types";

/** GET /developers */
export async function getDevelopers(): Promise<Developer[]> {
  const { data } = await apiClient.get<Developer[]>("/developers");
  return data;
}

/** GET /developers/{developer_id} */
export async function getDeveloper(developerId: string | number): Promise<Developer> {
  const { data } = await apiClient.get<Developer>(`/developers/${developerId}`);
  return data;
}

/** POST /developers */
export async function createDeveloper(payload: Partial<Developer>): Promise<Developer> {
  const { data } = await apiClient.post<Developer>("/developers", payload);
  return data;
}

/** PUT /developers/{developer_id} */
export async function updateDeveloper(
  developerId: string | number,
  payload: Partial<Developer>
): Promise<Developer> {
  const { data } = await apiClient.put<Developer>(`/developers/${developerId}`, payload);
  return data;
}

/** DELETE /developers/{developer_id} */
export async function deleteDeveloper(developerId: string | number): Promise<void> {
  await apiClient.delete(`/developers/${developerId}`);
}
