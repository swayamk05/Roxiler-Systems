import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#17494d"
    },
    secondary: {
      main: "#d17b0f"
    },
    text: {
      primary: "#142227",
      secondary: "#58666d"
    },
    background: {
      default: "#f5f1e8",
      paper: "#fffdf8"
    }
  },
  shape: {
    borderRadius: 18
  },
  typography: {
    fontFamily: '"Trebuchet MS", "Segoe UI", "Helvetica Neue", sans-serif',
    h4: {
      fontWeight: 800,
      letterSpacing: "-0.03em"
    },
    h5: {
      fontWeight: 700
    },
    h6: {
      fontWeight: 700
    },
    body2: {
      lineHeight: 1.6
    }
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          border: "1px solid rgba(23, 73, 77, 0.10)",
          boxShadow: "0 18px 40px rgba(20, 34, 39, 0.08)"
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#fffdf8"
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          fontWeight: 700,
          textTransform: "none",
          paddingInline: 18
        }
      }
    }
  }
});
