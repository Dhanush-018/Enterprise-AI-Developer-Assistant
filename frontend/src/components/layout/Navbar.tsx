import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  InputBase,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Typography,
  useMediaQuery,
  useTheme as useMuiTheme,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import { useNavigate } from "react-router-dom";
import { tokens } from "../../theme";
import { useAuth } from "../../hooks/useAuth";
import { SIDEBAR_WIDTH } from "./Sidebar";

interface NavbarProps {
  onMenuClick: () => void;
  themeMode: "dark" | "light";
  onToggleTheme: () => void;
}

const NOTIFICATIONS = [
  { id: 1, text: "Document 'payment-service-v3.md' finished indexing" },
  { id: 2, text: "New bug report assigned to Team Alpha" },
  { id: 3, text: "3 new developers added to Orion project" },
];

const Navbar: React.FC<NavbarProps> = ({ onMenuClick, themeMode, onToggleTheme }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const muiTheme = useMuiTheme();
  const isMdUp = useMediaQuery(muiTheme.breakpoints.up("md"));

  const [notifAnchor, setNotifAnchor] = useState<null | HTMLElement>(null);
  const [userAnchor, setUserAnchor] = useState<null | HTMLElement>(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "rgba(15,17,23,0.85)",
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${tokens.border}`,
        ml: isMdUp ? `${SIDEBAR_WIDTH}px` : 0,
        width: isMdUp ? `calc(100% - ${SIDEBAR_WIDTH}px)` : "100%",
        color: tokens.textPrimary,
      }}
    >
      <Toolbar sx={{ minHeight: "56px !important", gap: 1.5, px: { xs: 1.5, md: 3 } }}>
        {!isMdUp && (
          <IconButton onClick={onMenuClick} sx={{ color: tokens.textPrimary }}>
            <MenuRoundedIcon />
          </IconButton>
        )}

        {/* Search */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            bgcolor: "#11141C",
            border: `1px solid ${tokens.border}`,
            borderRadius: "10px",
            px: 1.5,
            py: 0.6,
            flex: 1,
            maxWidth: 420,
          }}
        >
          <SearchRoundedIcon sx={{ fontSize: 18, color: tokens.textDisabled }} />
          <InputBase
            placeholder="Search projects, docs, code…"
            sx={{ fontSize: "0.82rem", color: tokens.textPrimary, flex: 1 }}
          />
          <Typography
            variant="caption"
            sx={{
              border: `1px solid ${tokens.border}`,
              borderRadius: "6px",
              px: 0.6,
              py: 0.1,
              color: tokens.textDisabled,
              display: { xs: "none", sm: "block" },
            }}
          >
            ⌘K
          </Typography>
        </Box>

        <Box sx={{ flex: 1 }} />

        <IconButton onClick={onToggleTheme} size="small" sx={{ color: tokens.textSecondary }}>
          {themeMode === "dark" ? (
            <LightModeRoundedIcon sx={{ fontSize: 19 }} />
          ) : (
            <DarkModeRoundedIcon sx={{ fontSize: 19 }} />
          )}
        </IconButton>

        <IconButton
          size="small"
          onClick={(e) => setNotifAnchor(e.currentTarget)}
          sx={{ color: tokens.textSecondary }}
        >
          <Badge badgeContent={NOTIFICATIONS.length} color="primary" sx={{ "& .MuiBadge-badge": { fontSize: "0.6rem", height: 15, minWidth: 15 } }}>
            <NotificationsRoundedIcon sx={{ fontSize: 19 }} />
          </Badge>
        </IconButton>
        <Menu
          anchorEl={notifAnchor}
          open={!!notifAnchor}
          onClose={() => setNotifAnchor(null)}
          PaperProps={{ sx: { width: 320, mt: 1 } }}
        >
          <Typography variant="subtitle2" sx={{ px: 2, py: 1, color: tokens.textPrimary }}>
            Notifications
          </Typography>
          <Divider sx={{ borderColor: tokens.border }} />
          {NOTIFICATIONS.map((n) => (
            <MenuItem key={n.id} onClick={() => setNotifAnchor(null)} sx={{ whiteSpace: "normal", py: 1.2 }}>
              <Typography variant="body2">{n.text}</Typography>
            </MenuItem>
          ))}
        </Menu>

        <IconButton size="small" onClick={(e) => setUserAnchor(e.currentTarget)}>
          <Avatar sx={{ width: 28, height: 28, fontSize: "0.75rem", bgcolor: tokens.primary }}>
            {(user?.name || user?.email || "U").charAt(0).toUpperCase()}
          </Avatar>
        </IconButton>
        <Menu anchorEl={userAnchor} open={!!userAnchor} onClose={() => setUserAnchor(null)} PaperProps={{ sx: { mt: 1, width: 200 } }}>
          <MenuItem onClick={() => { setUserAnchor(null); navigate("/settings"); }}>
            <PersonRoundedIcon fontSize="small" sx={{ mr: 1.5 }} /> Profile & Settings
          </MenuItem>
          <Divider sx={{ borderColor: tokens.border }} />
          <MenuItem
            onClick={() => {
              setUserAnchor(null);
              logout();
              navigate("/login");
            }}
          >
            <LogoutRoundedIcon fontSize="small" sx={{ mr: 1.5 }} /> Log out
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
