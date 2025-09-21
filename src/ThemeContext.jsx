import React, { createContext, useContext, useState, useEffect } from "react";
import { createTheme } from "@mui/material/styles";

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const CustomThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode) {
      setIsDarkMode(JSON.parse(savedMode));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const lightTheme = createTheme({
    palette: {
      mode: "light",
      primary: {
        main: "rgb(0, 123, 255)",
        contrastText: "rgb(255, 255, 255)",
      },
      secondary: {
        main: "rgb(108, 117, 125)",
        contrastText: "rgb(255, 255, 255)",
      },
      background: {
        default: "rgb(240, 248, 255)",
        paper: "rgb(255, 255, 255)",
      },
      text: {
        primary: "rgb(9, 30, 66)",
        secondary: "rgb(108, 117, 125)",
      },
      divider: "rgb(222, 226, 230)",
      error: {
        main: "rgb(220, 53, 69)",
        contrastText: "rgb(255, 255, 255)",
      },
      warning: {
        main: "rgb(255, 193, 7)",
        contrastText: "rgb(9, 30, 66)",
      },
      info: {
        main: "rgb(23, 162, 184)",
        contrastText: "rgb(255, 255, 255)",
      },
      success: {
        main: "rgb(40, 167, 69)",
        contrastText: "rgb(255, 255, 255)",
      },
    },
    typography: {
      fontFamily:
        '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
      h1: { fontWeight: 700, letterSpacing: "-0.025em" },
      h2: { fontWeight: 700, letterSpacing: "-0.025em" },
      h3: { fontWeight: 600, letterSpacing: "-0.025em" },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      body1: { lineHeight: 1.6 },
      body2: { lineHeight: 1.5 },
      button: { fontWeight: 500, textTransform: "none" },
    },
    shape: { borderRadius: 8 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: "0.5rem",
            border: "1px solid rgb(222, 226, 230)",
            boxShadow:
              "0px 4px 10px 0px hsl(0 0% 0% / 0.10), 0px 4px 6px -1px hsl(0 0% 0% / 0.10)",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: "0.5rem",
            fontWeight: 500,
            textTransform: "none",
            boxShadow: "none",
            "&:hover": {
              boxShadow:
                "0px 4px 10px 0px hsl(0 0% 0% / 0.10), 0px 2px 4px -1px hsl(0 0% 0% / 0.10)",
              transform: "translateY(-1px)",
            },
          },
        },
      },
    },
  });

  const darkTheme = createTheme({
    palette: {
      mode: "dark",
      primary: {
        main: "rgb(51, 153, 255)",
        contrastText: "rgb(10, 25, 47)",
      },
      secondary: {
        main: "rgb(136, 146, 176)",
        contrastText: "rgb(10, 25, 47)",
      },
      background: {
        default: "rgb(10, 25, 47)",
        paper: "rgb(23, 42, 70)",
      },
      text: {
        primary: "rgb(224, 230, 241)",
        secondary: "rgb(168, 178, 209)",
      },
      divider: "rgb(42, 75, 124)",
      error: {
        main: "rgb(255, 77, 77)",
        contrastText: "rgb(10, 25, 47)",
      },
      warning: {
        main: "rgb(255, 215, 0)",
        contrastText: "rgb(10, 25, 47)",
      },
      info: {
        main: "rgb(77, 210, 255)",
        contrastText: "rgb(10, 25, 47)",
      },
      success: {
        main: "rgb(51, 204, 51)",
        contrastText: "rgb(10, 25, 47)",
      },
    },
    typography: {
      fontFamily:
        '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
      h1: { fontWeight: 700, letterSpacing: "-0.025em" },
      h2: { fontWeight: 700, letterSpacing: "-0.025em" },
      h3: { fontWeight: 600, letterSpacing: "-0.025em" },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      body1: { lineHeight: 1.6 },
      body2: { lineHeight: 1.5 },
      button: { fontWeight: 500, textTransform: "none" },
    },
    shape: { borderRadius: 8 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: "0.5rem",
            border: "1px solid rgb(42, 75, 124)",
            boxShadow:
              "0px 4px 10px 0px hsl(0 0% 0% / 0.20), 0px 4px 6px -1px hsl(0 0% 0% / 0.20)",
            backgroundColor: "rgb(23, 42, 70)",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: "0.5rem",
            fontWeight: 500,
            textTransform: "none",
            boxShadow: "none",
            "&:hover": {
              boxShadow:
                "0px 4px 10px 0px hsl(0 0% 0% / 0.20), 0px 2px 4px -1px hsl(0 0% 0% / 0.20)",
              transform: "translateY(-1px)",
            },
          },
        },
      },
    },
  });

  const value = {
    isDarkMode,
    toggleDarkMode,
    theme: isDarkMode ? darkTheme : lightTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
