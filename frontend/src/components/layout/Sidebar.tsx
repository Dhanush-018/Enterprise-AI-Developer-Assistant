import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Avatar,
  Tooltip,
} from "@mui/material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import GroupRoundedIcon from "@mui/icons-material/GroupRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import { tokens } from "../../theme";
import { useAuth } from "../../hooks/useAuth";

export const SIDEBAR_WIDTH = 230;

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard", icon: DashboardRoundedIcon },
  { label: "AI Chat", path: "/chat", icon: ForumRoundedIcon },
  { label: "Projects", path: "/projects", icon: FolderRoundedIcon },
  { label: "Developers", path: "/developers", icon: GroupRoundedIcon },
  { label: "Documents", path: "/documents", icon: DescriptionRoundedIcon },
  { label: "Settings", path: "/settings", icon: SettingsRoundedIcon },
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onMobileClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const content = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: tokens.sidebar,
      }}
    >
      {/* Brand */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, px: 2.5, py: 2.5 }}>
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: "9px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `linear-gradient(135deg, ${tokens.primary}, #4E3BD6)`,
            flexShrink: 0,
          }}
        >
          <TerminalRoundedIcon sx={{ fontSize: 18, color: "#fff" }} />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle1" noWrap sx={{ fontSize: "0.9rem", lineHeight: 1.2 }}>
            DevMind
          </Typography>
          <Typography variant="caption" noWrap sx={{ display: "block", lineHeight: 1.2 }}>
            Enterprise AI Assistant
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ borderColor: tokens.border }} />

      {/* Nav */}
      <List sx={{ flex: 1, px: 1.5, py: 1.5, display: "flex", flexDirection: "column", gap: 0.5 }}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const selected = location.pathname.startsWith(item.path);
          return (
            <ListItemButton
              key={item.path}
              selected={selected}
              onClick={() => {
                navigate(item.path);
                onMobileClose();
              }}
              sx={{
                borderRadius: "10px",
                py: 1,
                px: 1.5,
                color: selected ? tokens.textPrimary : tokens.textSecondary,
                "&.Mui-selected": {
                  bgcolor: tokens.primaryMuted,
                  color: tokens.primary,
                  "&:hover": { bgcolor: tokens.primaryMuted },
                },
                "&:hover": { bgcolor: "rgba(255,255,255,0.04)" },
              }}
            >
              <ListItemIcon sx={{ minWidth: 34, color: "inherit" }}>
                <Icon sx={{ fontSize: 20 }} />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: "0.85rem", fontWeight: selected ? 700 : 500 }}
              />
              {selected && (
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    bgcolor: tokens.primary,
                  }}
                />
              )}
            </ListItemButton>
          );
        })}
      </List>

      <Divider sx={{ borderColor: tokens.border }} />

      {/* Footer / user */}
      <Box sx={{ p: 1.5 }}>
        <Tooltip title={user?.email ?? ""}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              p: 1,
              borderRadius: "10px",
              cursor: "pointer",
              "&:hover": { bgcolor: "rgba(255,255,255,0.04)" },
            }}
            onClick={() => navigate("/settings")}
          >
            <Avatar sx={{ width: 30, height: 30, fontSize: "0.8rem", bgcolor: tokens.primary }}>
              {(user?.name || user?.full_name || user?.email || "U").charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" noWrap sx={{ color: tokens.textPrimary, fontWeight: 600, fontSize: "0.78rem" }}>
                {user?.name || user?.full_name || "Signed in"}
              </Typography>
              <Typography variant="caption" noWrap sx={{ display: "block" }}>
                {user?.role || user?.email || "Developer"}
              </Typography>
            </Box>
          </Box>
        </Tooltip>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Desktop: fixed permanent sidebar */}
      <Box
        component="nav"
        sx={{
          width: SIDEBAR_WIDTH,
          flexShrink: 0,
          display: { xs: "none", md: "block" },
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          borderRight: `1px solid ${tokens.border}`,
          zIndex: (theme) => theme.zIndex.drawer,
        }}
      >
        {content}
      </Box>

      {/* Mobile: temporary drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { width: SIDEBAR_WIDTH, boxSizing: "border-box", border: "none" },
        }}
      >
        {content}
      </Drawer>
    </>
  );
};

export default Sidebar;
