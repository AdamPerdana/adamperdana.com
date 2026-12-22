"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#E8DCC8",
      contrastText: "#171614",
    },
    background: {
      default: "#171614",
      paper: "#201F1C",
    },
    text: {
      primary: "#F5F1EA",
      secondary: "#B8B0A3",
    },
    divider: "#34312C",
  },
  typography: {
    fontFamily: "var(--font-roboto), Arial, sans-serif",
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: "smooth" },
        "section[id]": { scrollMarginTop: 72 },
      },
    },
  },
});

export default theme;
