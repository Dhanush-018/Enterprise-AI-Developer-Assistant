import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Chip,
  Card,
  Skeleton,
  TableContainer,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import UploadFileRoundedIcon from "@mui/icons-material/UploadFileRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import PictureAsPdfRoundedIcon from "@mui/icons-material/PictureAsPdfRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import TableChartRoundedIcon from "@mui/icons-material/TableChartRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { tokens } from "../theme";
import StatusChip from "../components/common/StatusChip";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import ConfirmDialog from "../components/common/ConfirmDialog";
import UploadDialog from "../components/documents/UploadDialog";
import DocumentDetailsDialog from "../components/documents/DocumentDetailsDialog";
import { getDocuments, uploadDocument, deleteDocument } from "../api/documents";
import type { DocumentItem } from "../types";

function fileIcon(type?: string) {
  const t = (type || "").toLowerCase();
  if (t.includes("pdf")) return { Icon: PictureAsPdfRoundedIcon, color: tokens.error };
  if (["py", "js", "ts", "java", "sql", "yaml", "xml"].some((ext) => t.includes(ext)))
    return { Icon: CodeRoundedIcon, color: tokens.info };
  if (["csv", "xls", "xlsx"].some((ext) => t.includes(ext))) return { Icon: TableChartRoundedIcon, color: tokens.success };
  return { Icon: DescriptionRoundedIcon, color: tokens.textSecondary };
}

const DocumentsPage: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");

  const [uploadOpen, setUploadOpen] = useState(false);
  const [detailsDoc, setDetailsDoc] = useState<DocumentItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DocumentItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchDocuments = () => {
    setLoading(true);
    setError(false);
    getDocuments()
      .then(setDocuments)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  useEffect(fetchDocuments, []);

  const filtered = useMemo(
    () =>
      documents.filter((d) =>
        [d.file_name, d.filename, d.name, d.project]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [documents, search]
  );

  const handleUpload = async (file: File, onProgress: (pct: number) => void) => {
    const created = await uploadDocument(file, undefined, onProgress);
    setDocuments((prev) => [created, ...prev]);
    return created;
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteDocument(deleteTarget.id);
      setDocuments((prev) => prev.filter((d) => d.id !== deleteTarget.id));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
        <Box>
          <Typography variant="h4">Documents</Typography>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            {documents.length} documents indexed in your knowledge base
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<UploadFileRoundedIcon />} onClick={() => setUploadOpen(true)}>
          Upload Document
        </Button>
      </Box>

      <TextField
        placeholder="Search documents by name or project…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ maxWidth: 420 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchRoundedIcon sx={{ fontSize: 18, color: tokens.textDisabled }} />
            </InputAdornment>
          ),
        }}
      />

      {loading ? (
        <Skeleton variant="rounded" height={360} />
      ) : error ? (
        <ErrorState onRetry={fetchDocuments} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={DescriptionRoundedIcon}
          title="No documents yet"
          description="Upload technical documents, source code, or design specs to start indexing your knowledge base."
          actionLabel="Upload Document"
          onAction={() => setUploadOpen(true)}
        />
      ) : (
        <Card sx={{ overflow: "hidden" }}>
          <TableContainer sx={{ maxWidth: "100%" }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>File</TableCell>
                  <TableCell>Project</TableCell>
                  <TableCell>Uploaded</TableCell>
                  <TableCell>Chunks</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((doc) => {
                  const name = doc.file_name || doc.filename || doc.name || "Untitled";
                  const { Icon, color } = fileIcon(doc.file_type || name.split(".").pop());
                  return (
                    <TableRow key={doc.id} hover>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                          <Icon sx={{ fontSize: 18, color }} />
                          <Typography variant="body2" sx={{ color: tokens.textPrimary, fontWeight: 500 }} noWrap>
                            {name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {doc.project ? <Chip size="small" label={doc.project} /> : <Typography variant="caption">—</Typography>}
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{doc.uploaded_at || doc.created_at || "—"}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{doc.chunk_count ?? "—"}</Typography>
                      </TableCell>
                      <TableCell>
                        <StatusChip status={doc.status || (doc.indexed ? "Indexed" : "Not Indexed")} />
                      </TableCell>
                      <TableCell align="right">
                        <IconButton size="small" onClick={() => setDetailsDoc(doc)}>
                          <VisibilityRoundedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                        <IconButton size="small" onClick={() => setDeleteTarget(doc)}>
                          <DeleteOutlineRoundedIcon sx={{ fontSize: 16, color: tokens.error }} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      <UploadDialog open={uploadOpen} onClose={() => setUploadOpen(false)} onUpload={handleUpload} />
      <DocumentDetailsDialog open={!!detailsDoc} onClose={() => setDetailsDoc(null)} document={detailsDoc} />
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete document"
        description={`This will remove "${deleteTarget?.file_name || deleteTarget?.filename || deleteTarget?.name}" from the knowledge base.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </Box>
  );
};

export default DocumentsPage;
