import React from "react";
import { Chip } from "@mui/material";
import { tokens } from "../../theme";

const STATUS_COLOR: Record<string, string> = {
  active: tokens.success,
  "in progress": tokens.info,
  in_progress: tokens.info,
  completed: tokens.success,
  done: tokens.success,
  "on hold": tokens.warning,
  on_hold: tokens.warning,
  blocked: tokens.error,
  failed: tokens.error,
  pending: tokens.warning,
  indexed: tokens.success,
  indexing: tokens.info,
  "not indexed": tokens.textDisabled,
  archived: tokens.textDisabled,
};

function normalize(status?: string) {
  return (status || "").toLowerCase().trim();
}

const StatusChip: React.FC<{ status?: string; label?: string }> = ({ status, label }) => {
  const key = normalize(status);
  const color = STATUS_COLOR[key] || tokens.textSecondary;
  return (
    <Chip
      size="small"
      label={label || status || "Unknown"}
      sx={{
        bgcolor: `${color}1F`,
        color,
        border: `1px solid ${color}40`,
        textTransform: "capitalize",
      }}
    />
  );
};

export default StatusChip;
