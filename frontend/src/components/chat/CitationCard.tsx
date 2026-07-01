import React from "react";
import { Box, Typography, Chip } from "@mui/material";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import { tokens } from "../../theme";
import type { ChatCitation } from "../../types";

const CitationCard: React.FC<{ citation: ChatCitation }> = ({ citation }) => {
  const confidencePct =
    typeof citation.confidence === "number"
      ? `${Math.round(citation.confidence <= 1 ? citation.confidence * 100 : citation.confidence)}%`
      : undefined;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        gap: 1,
        p: 1.25,
        borderRadius: "10px",
        border: `1px solid ${tokens.border}`,
        bgcolor: "#11141C",
        minWidth: 200,
        maxWidth: 260,
      }}
    >
      <DescriptionRoundedIcon sx={{ fontSize: 16, color: tokens.info, mt: 0.2 }} />
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" noWrap sx={{ color: tokens.textPrimary, fontWeight: 600, fontSize: "0.78rem" }}>
          {citation.file_name || "Unknown file"}
        </Typography>
        {citation.repository && (
          <Typography variant="caption" noWrap sx={{ display: "block" }}>
            {citation.repository}
          </Typography>
        )}
        <Box sx={{ display: "flex", gap: 0.5, mt: 0.5, flexWrap: "wrap" }}>
          {citation.class_or_function && (
            <Chip size="small" label={citation.class_or_function} sx={{ height: 18, fontSize: "0.6rem" }} />
          )}
          {citation.line_reference && (
            <Chip size="small" label={citation.line_reference} sx={{ height: 18, fontSize: "0.6rem" }} />
          )}
          {confidencePct && (
            <Chip
              size="small"
              label={confidencePct}
              sx={{ height: 18, fontSize: "0.6rem", bgcolor: `${tokens.success}1F`, color: tokens.success }}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default CitationCard;
