import { createTheme, alpha } from "@mui/material/styles";

/**
 * Design tokens
 * ---------------------------------------------------------------------------
 * Background : #0F1117
 * Surface/Card: #171B24
 * Sidebar    : #151923
 * Primary    : #7C5CFF
 * Radius     : 16px
 * Font       : Inter (UI), JetBrains Mono (code)
 * Grid       : 8px base spacing unit
 */
export const tokens = {
  background: "#0F1117",
  surface: "#171B24",
  surfaceElevated: "#1D2230",
  sidebar: "#151923",
  border: "#262B38",
  borderStrong: "#323847",
  primary: "#7C5CFF",
  primaryHover: "#8F72FF",
  primaryMuted: "#7C5CFF1A",
  success: "#3DD9A4",
  warning: "#F5B942",
  error: "#F1554C",
  info: "#4FA6FF",
  textPrimary: "#EDEFF5",
  textSecondary: "#9AA2B1",
  textDisabled: "#5B6172",
  radius: 16,
  radiusSm: 10,
  radiusLg: 20,
};

const theme = createTheme({
  spacing: 8,
  shape: {
    borderRadius: tokens.radius,
  },
  palette: {
    mode: "dark",
    background: {
      default: tokens.background,
      paper: tokens.surface,
    },
    primary: {
      main: tokens.primary,
      light: tokens.primaryHover,
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: tokens.info,
    },
    success: { main: tokens.success },
    warning: { main: tokens.warning },
    error: { main: tokens.error },
    info: { main: tokens.info },
    text: {
      primary: tokens.textPrimary,
      secondary: tokens.textSecondary,
      disabled: tokens.textDisabled,
    },
    divider: tokens.border,
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontWeight: 800, letterSpacing: -0.5 },
    h2: { fontWeight: 800, letterSpacing: -0.5 },
    h3: { fontWeight: 700, letterSpacing: -0.3 },
    h4: { fontWeight: 700, letterSpacing: -0.3, fontSize: "1.5rem" },
    h5: { fontWeight: 700, fontSize: "1.15rem" },
    h6: { fontWeight: 600, fontSize: "1rem" },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600, fontSize: "0.8125rem", color: tokens.textSecondary },
    body1: { fontSize: "0.9rem" },
    body2: { fontSize: "0.8125rem", color: tokens.textSecondary },
    caption: { fontSize: "0.7rem", color: tokens.textSecondary },
    button: { fontWeight: 600, textTransform: "none" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "*": { boxSizing: "border-box" },
        body: {
          backgroundColor: tokens.background,
          scrollbarColor: `${tokens.borderStrong} transparent`,
        },
        "*::-webkit-scrollbar": { width: 8, height: 8 },
        "*::-webkit-scrollbar-track": { background: "transparent" },
        "*::-webkit-scrollbar-thumb": {
          background: tokens.borderStrong,
          borderRadius: 8,
        },
        "*::-webkit-scrollbar-thumb:hover": { background: tokens.textDisabled },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: tokens.surface,
          border: `1px solid ${tokens.border}`,
        },
        rounded: { borderRadius: tokens.radius },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.surface,
          border: `1px solid ${tokens.border}`,
          borderRadius: tokens.radius,
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radiusSm,
          paddingInline: 16,
          paddingBlock: 8,
        },
        containedPrimary: {
          boxShadow: "none",
          "&:hover": { boxShadow: `0 0 0 3px ${alpha(tokens.primary, 0.18)}` },
        },
        outlined: {
          borderColor: tokens.border,
          "&:hover": { borderColor: tokens.primary, backgroundColor: alpha(tokens.primary, 0.08) },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600, fontSize: "0.7rem" },
      },
    },
    MuiTextField: {
      defaultProps: { size: "small" },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radiusSm,
          backgroundColor: "#11141C",
        },
        notchedOutline: { borderColor: tokens.border },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: tokens.border },
        head: {
          color: tokens.textSecondary,
          fontWeight: 700,
          fontSize: "0.7rem",
          textTransform: "uppercase",
          letterSpacing: 0.5,
          backgroundColor: tokens.sidebar,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { backgroundColor: tokens.surfaceElevated, borderRadius: tokens.radiusLg },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: tokens.surfaceElevated,
          border: `1px solid ${tokens.border}`,
          fontSize: "0.7rem",
        },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: { backgroundColor: alpha(tokens.textDisabled, 0.15) },
      },
    },
  },
});

export default theme;
