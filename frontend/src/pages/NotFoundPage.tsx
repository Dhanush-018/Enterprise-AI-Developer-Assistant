import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { tokens } from "../theme";

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        bgcolor: tokens.background,
        textAlign: "center",
        p: 3,
      }}
    >
      <Typography variant="h1" sx={{ fontSize: "5rem", color: tokens.primary }}>
        404
      </Typography>
      <Typography variant="h5">Page not found</Typography>
      <Typography variant="body2" sx={{ maxWidth: 360 }}>
        The page you're looking for doesn't exist or has been moved.
      </Typography>
      <Button variant="contained" onClick={() => navigate("/dashboard")} sx={{ mt: 1 }}>
        Back to Dashboard
      </Button>
    </Box>
  );
};

export default NotFoundPage;
