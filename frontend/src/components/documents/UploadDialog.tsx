import React, { useRef, useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Box, Typography, LinearProgress } from "@mui/material";
import UploadFileRoundedIcon from "@mui/icons-material/UploadFileRounded";
import { tokens } from "../../theme";
import type { DocumentItem } from "../../types";

interface UploadDialogProps {
  open: boolean;
  onClose: () => void;
  onUpload: (file: File, onProgress: (pct: number) => void) => Promise<DocumentItem>;
}

const UploadDialog: React.FC<UploadDialogProps> = ({ open, onClose, onUpload }) => {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setFile(null);
    setProgress(0);
    setUploading(false);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      await onUpload(file, setProgress);
      reset();
      onClose();
    } catch {
      setUploading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={() => {
        if (!uploading) {
          reset();
          onClose();
        }
      }}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{ fontWeight: 700 }}>Upload Document</DialogTitle>
      <DialogContent>
        <Box
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const dropped = e.dataTransfer.files?.[0];
            if (dropped) setFile(dropped);
          }}
          onClick={() => inputRef.current?.click()}
          sx={{
            border: `1.5px dashed ${dragOver ? tokens.primary : tokens.border}`,
            borderRadius: "14px",
            py: 5,
            textAlign: "center",
            cursor: "pointer",
            bgcolor: dragOver ? tokens.primaryMuted : "transparent",
            transition: "all .15s",
          }}
        >
          <input
            ref={inputRef}
            type="file"
            hidden
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          <UploadFileRoundedIcon sx={{ fontSize: 34, color: tokens.primary, mb: 1 }} />
          <Typography variant="body2" sx={{ color: tokens.textPrimary, fontWeight: 600 }}>
            {file ? file.name : "Click to browse or drag a file here"}
          </Typography>
          <Typography variant="caption">
            PDF, DOCX, TXT, Markdown, CSV, Excel, JSON, or source code files
          </Typography>
        </Box>

        {uploading && (
          <Box sx={{ mt: 2 }}>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 6,
                borderRadius: 4,
                bgcolor: tokens.border,
                "& .MuiLinearProgress-bar": { bgcolor: tokens.primary, borderRadius: 4 },
              }}
            />
            <Typography variant="caption" sx={{ mt: 0.5, display: "block", textAlign: "right" }}>
              {progress}%
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} color="inherit" disabled={uploading}>
          Cancel
        </Button>
        <Button onClick={handleUpload} variant="contained" disabled={!file || uploading}>
          {uploading ? "Uploading…" : "Upload"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UploadDialog;
