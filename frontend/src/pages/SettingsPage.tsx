import React from "react";
import { Box, Typography, Card, Avatar, Grid, Divider, Button, Switch, FormControlLabel } from "@mui/material";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { useNavigate } from "react-router-dom";
import { tokens } from "../theme";
import { useAuth } from "../hooks/useAuth";

interface SettingsPageProps {
  themeMode: "dark" | "light";
  onToggleTheme: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ themeMode, onToggleTheme }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, maxWidth: 720 }}>
      <Box>
        <Typography variant="h4">Settings</Typography>
        <Typography variant="body2" sx={{ mt: 0.5 }}>
          Manage your profile and preferences
        </Typography>
      </Box>

      <Card sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>
          Profile
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <Avatar sx={{ width: 56, height: 56, bgcolor: tokens.primary, fontSize: "1.2rem" }}>
            {(user?.name || user?.email || "U").charAt(0).toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="subtitle1">{user?.name || user?.full_name || "Developer"}</Typography>
            <Typography variant="body2">{user?.email}</Typography>
          </Box>
        </Box>
        <Divider sx={{ borderColor: tokens.border, mb: 2 }} />
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography variant="caption" sx={{ textTransform: "uppercase" }}>
              Role
            </Typography>
            <Typography variant="body2" sx={{ color: tokens.textPrimary, mt: 0.25 }}>
              {user?.role || "Software Developer"}
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="caption" sx={{ textTransform: "uppercase" }}>
              Account ID
            </Typography>
            <Typography variant="body2" sx={{ color: tokens.textPrimary, mt: 0.25 }}>
              {String(user?.id ?? "—")}
            </Typography>
          </Grid>
        </Grid>
      </Card>

      <Card sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
          Preferences
        </Typography>
        <FormControlLabel
          control={<Switch checked={themeMode === "light"} onChange={onToggleTheme} />}
          label={<Typography variant="body2">Light mode</Typography>}
        />
      </Card>

      <Card sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 1.5, color: tokens.error }}>
          Session
        </Typography>
        <Button
          variant="outlined"
          color="error"
          startIcon={<LogoutRoundedIcon />}
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Log out
        </Button>
      </Card>
    </Box>
  );
};

export default SettingsPage;
