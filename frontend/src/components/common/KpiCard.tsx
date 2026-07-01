import React from "react";
import { Card, Box, Typography, Skeleton } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import { tokens } from "../../theme";

interface KpiCardProps {
  label: string;
  value: string | number;
  icon: SvgIconComponent;
  accent?: string;
  trend?: { value: string; positive: boolean };
  loading?: boolean;
}

const KpiCard: React.FC<KpiCardProps> = ({ label, value, icon: Icon, accent = tokens.primary, trend, loading }) => {
  return (
    <Card sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1.25, height: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Typography variant="subtitle2" sx={{ textTransform: "uppercase", letterSpacing: 0.4, fontSize: "0.68rem" }}>
          {label}
        </Typography>
        <Box
          sx={{
            width: 30,
            height: 30,
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: `${accent}1F`,
          }}
        >
          <Icon sx={{ fontSize: 16, color: accent }} />
        </Box>
      </Box>

      {loading ? (
        <Skeleton variant="text" width={70} height={36} />
      ) : (
        <Typography variant="h4" sx={{ fontSize: "1.65rem" }}>
          {value}
        </Typography>
      )}

      {trend && !loading && (
        <Typography
          variant="caption"
          sx={{ color: trend.positive ? tokens.success : tokens.error, fontWeight: 600 }}
        >
          {trend.positive ? "▲" : "▼"} {trend.value}
        </Typography>
      )}
    </Card>
  );
};

export default KpiCard;
