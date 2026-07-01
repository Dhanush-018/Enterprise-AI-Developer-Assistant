import apiClient from "./client";
import type { DocumentItem } from "../types";

/** GET /documents */
export async function getDocuments(): Promise<DocumentItem[]> {
  const { data } = await apiClient.get<DocumentItem[]>("/documents");
  return data;
}

/** GET /documents/{document_id} */
export async function getDocument(documentId: string | number): Promise<DocumentItem> {
  const { data } = await apiClient.get<DocumentItem>(`/documents/${documentId}`);
  return data;
}

/**
 * POST /documents/upload
 * Confirmed schema: `Body_upload_document_documents_upload_post`
 * -> multipart/form-data file upload.
 */
export async function uploadDocument(
  file: File,
  extraFields?: Record<string, string>,
  onProgress?: (percent: number) => void
): Promise<DocumentItem> {
  const formData = new FormData();
  formData.append("file", file);
  if (extraFields) {
    Object.entries(extraFields).forEach(([key, value]) => formData.append(key, value));
  }

  const { data } = await apiClient.post<DocumentItem>("/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (evt) => {
      if (onProgress && evt.total) {
        onProgress(Math.round((evt.loaded / evt.total) * 100));
      }
    },
  });
  return data;
}

/** DELETE /documents/{document_id} */
export async function deleteDocument(documentId: string | number): Promise<void> {
  await apiClient.delete(`/documents/${documentId}`);
}
