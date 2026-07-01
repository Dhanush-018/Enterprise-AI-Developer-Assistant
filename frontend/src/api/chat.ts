import apiClient from "./client";
import type { ChatRequest, ChatResponse } from "../types";

/** POST /chat */
export async function sendChatMessage(payload: ChatRequest): Promise<ChatResponse> {
  const { data } = await apiClient.post<ChatResponse>("/chat", payload);
  return data;
}

/** GET /health */
export async function getHealth(): Promise<Record<string, unknown>> {
  const { data } = await apiClient.get("/health");
  return data;
}

/** GET /db-test */
export async function getDbTest(): Promise<Record<string, unknown>> {
  const { data } = await apiClient.get("/db-test");
  return data;
}
