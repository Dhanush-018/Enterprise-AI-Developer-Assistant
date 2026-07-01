import React, { useMemo, useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import darkTheme, { tokens } from "./theme";
import { createTheme } from "@mui/material/styles";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import AIChatPage from "./pages/AIChatPage";
import ProjectsPage from "./pages/ProjectsPage";
import DevelopersPage from "./pages/DevelopersPage";
import DocumentsPage from "./pages/DocumentsPage";
import SettingsPage from "./pages/SettingsPage";
import NotFoundPage from "./pages/NotFoundPage";

// A light variant is offered from Settings for accessibility/preference,
// while the default and primary design direction remains the requested
// dark, premium enterprise theme.
const lightTheme = createTheme({
  shape: { borderRadius: tokens.radius },
  typography: darkTheme.typography,
  palette: {
    mode: "light",
    background: { default: "#F5F6FA", paper: "#FFFFFF" },
    primary: { main: tokens.primary, contrastText: "#fff" },
    text: { primary: "#1A1D27", secondary: "#666D80" },
    divider: "#E4E7EE",
  },
});

const App: React.FC = () => {
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const activeTheme = useMemo(() => (themeMode === "dark" ? darkTheme : lightTheme), [themeMode]);
  const toggleTheme = () => setThemeMode((m) => (m === "dark" ? "light" : "dark"));

  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route
              element={
                <ProtectedRoute>
                  <AppLayout themeMode={themeMode} onToggleTheme={toggleTheme} />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/chat" element={<AIChatPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/developers" element={<DevelopersPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/settings" element={<SettingsPage themeMode={themeMode} onToggleTheme={toggleTheme} />} />
            </Route>

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
