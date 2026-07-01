import apiClient from "./client";
import type { Project } from "../types";

/** GET /projects */
export async function getProjects(): Promise<Project[]> {
  const { data } = await apiClient.get<Project[]>("/projects");
  return data;
}

/** GET /projects/{project_id} */
export async function getProject(projectId: string | number): Promise<Project> {
  const { data } = await apiClient.get<Project>(`/projects/${projectId}`);
  return data;
}

/** POST /projects */
export async function createProject(payload: Partial<Project>): Promise<Project> {
  const { data } = await apiClient.post<Project>("/projects", payload);
  return data;
}

/** PUT /projects/{project_id} */
export async function updateProject(
  projectId: string | number,
  payload: Partial<Project>
): Promise<Project> {
  const { data } = await apiClient.put<Project>(`/projects/${projectId}`, payload);
  return data;
}

/** DELETE /projects/{project_id} */
export async function deleteProject(projectId: string | number): Promise<void> {
  await apiClient.delete(`/projects/${projectId}`);
}
