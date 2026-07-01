import React, { useState } from "react";
import { Box } from "@mui/material";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar, { SIDEBAR_WIDTH } from "./Sidebar";
import Navbar from "./Navbar";
import { tokens } from "../../theme";

interface AppLayoutProps {
  themeMode: "dark" | "light";
  onToggleTheme: () => void;
}

const AppLayout: React.FC<AppLayoutProps> = ({ themeMode, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isChatPage = location.pathname.startsWith("/chat");

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: tokens.background }}>
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

      <Box
        sx={{
          flexGrow: 1,
          minWidth: 0,
          ml: { xs: 0, md: `${SIDEBAR_WIDTH}px` },
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <Navbar onMenuClick={() => setMobileOpen(true)} themeMode={themeMode} onToggleTheme={onToggleTheme} />

        <Box
          component="main"
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            // Chat needs edge-to-edge scrolling panels; other pages get
            // consistent 8px-grid page padding so content sits close to
            // the sidebar without touching it.
            p: isChatPage ? 0 : { xs: 2, md: 3 },
            overflow: isChatPage ? "hidden" : "visible",
            maxWidth: isChatPage ? "100%" : 1600,
            width: "100%",
            mx: isChatPage ? 0 : "auto",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AppLayout;
