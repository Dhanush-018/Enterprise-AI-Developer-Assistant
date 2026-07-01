import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Box, Typography, Divider, Grid } from "@mui/material";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import { tokens } from "../../theme";
import StatusChip from "../common/StatusChip";
import type { DocumentItem } from "../../types";

const Field: React.FC<{ label: string; value?: React.ReactNode }> = ({ label, value }) => (
  <Box>
    <Typography variant="caption" sx={{ textTransform: "uppercase", letterSpacing: 0.4 }}>
      {label}
    </Typography>
    <Typography variant="body2" sx={{ color: tokens.textPrimary, mt: 0.25 }}>
      {value ?? "—"}
    </Typography>
  </Box>
);

const DocumentDetailsDialog: React.FC<{ open: boolean; onClose: () => void; document: DocumentItem | null }> = ({
  open,
  onClose,
  document,
}) => {
  if (!document) return null;
  const name = document.file_name || document.filename || document.name;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1.5, fontWeight: 700 }}>
        <DescriptionRoundedIcon sx={{ color: tokens.info }} />
        {name}
      </DialogTitle>
      <DialogContent>
        <Divider sx={{ borderColor: tokens.border, mb: 2 }} />
        <Grid container spacing={2.5}>
          <Grid item xs={6}>
            <Field label="File type" value={document.file_type} />
          </Grid>
          <Grid item xs={6}>
            <Field label="Status" value={<StatusChip status={document.status || (document.indexed ? "Indexed" : "Not Indexed")} />} />
          </Grid>
          <Grid item xs={6}>
            <Field label="Project" value={document.project} />
          </Grid>
          <Grid item xs={6}>
            <Field label="Chunk count" value={document.chunk_count ?? "—"} />
          </Grid>
          <Grid item xs={6}>
            <Field label="Uploaded" value={document.uploaded_at || document.created_at} />
          </Grid>
          <Grid item xs={6}>
            <Field label="Size" value={document.size ? `${(document.size / 1024).toFixed(1)} KB` : undefined} />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DocumentDetailsDialog;
