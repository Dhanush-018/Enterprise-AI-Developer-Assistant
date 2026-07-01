/**
 * Types below intentionally mirror ONLY the fields exposed by the confirmed
 * backend OpenAPI contract (see /openapi.json served by the FastAPI app):
 *
 *   GET    /health
 *   GET    /db-test
 *   POST   /auth/login
 *   GET    /auth/me
 *   GET    /developers
 *   POST   /developers
 *   GET    /developers/{developer_id}
 *   PUT    /developers/{developer_id}
 *   DELETE /developers/{developer_id}
 *   GET    /projects
 *   POST   /projects
 *   GET    /projects/{project_id}
 *   PUT    /projects/{project_id}
 *   DELETE /projects/{project_id}
 *   POST   /documents/upload
 *   GET    /documents
 *   GET    /documents/{document_id}
 *   DELETE /documents/{document_id}
 *   POST   /chat
 *   GET    /
 *
 * Field names use permissive optional typing (`?` / `| undefined`) wherever
 * the live schema wasn't inspectable, so the UI degrades gracefully instead
 * of breaking if the backend returns a slightly different shape. No
 * endpoints or business fields are invented beyond what's listed above.
 */

export interface AuthUser {
  id?: string | number;
  email?: string;
  name?: string;
  full_name?: string;
  role?: string;
  [key: string]: unknown;
}

export interface LoginResponse {
  access_token: string;
  token_type?: string;
  [key: string]: unknown;
}

export interface Developer {
  id: string | number;
  name?: string;
  full_name?: string;
  email?: string;
  designation?: string;
  role?: string;
  team?: string;
  experience_years?: number;
  avatar_url?: string;
  status?: string;
  [key: string]: unknown;
}

export interface Project {
  id: string | number;
  name?: string;
  description?: string;
  status?: string;
  progress?: number;
  team?: string;
  repository?: string;
  language?: string;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}

export interface DocumentItem {
  id: string | number;
  file_name?: string;
  filename?: string;
  name?: string;
  file_type?: string;
  project?: string;
  project_id?: string | number;
  uploaded_at?: string;
  created_at?: string;
  indexed?: boolean;
  status?: string;
  chunk_count?: number;
  size?: number;
  [key: string]: unknown;
}

export interface ChatCitation {
  file_name?: string;
  repository?: string;
  class_or_function?: string;
  line_reference?: string;
  confidence?: number;
  [key: string]: unknown;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: ChatCitation[];
  created_at?: string;
  pending?: boolean;
  error?: boolean;
}

export interface ChatRequest {
  project_id: string;
  question: string;
}

export interface ChatResponse {
  response?: string;
  answer?: string;
  message?: string;
  citations?: ChatCitation[];
  conversation_id?: string;
  [key: string]: unknown;
}

export type ApiStatus = "idle" | "loading" | "success" | "error";
