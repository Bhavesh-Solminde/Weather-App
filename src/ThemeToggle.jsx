import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { useTheme } from "./ThemeContext";

const ThemeToggle = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <Tooltip title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}>
      <IconButton
        onClick={toggleDarkMode}
        className="theme-toggle"
        sx={{
          position: "fixed",
          top: "1rem",
          right: "1rem",
          backgroundColor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          color: "text.primary",
          zIndex: 1000,
          boxShadow:
            "0px 4px 10px 0px hsl(0 0% 0% / 0.10), 0px 2px 4px -1px hsl(0 0% 0% / 0.10)",
          "&:hover": {
            transform: "scale(1.05)",
            boxShadow:
              "0px 4px 10px 0px hsl(0 0% 0% / 0.20), 0px 4px 6px -1px hsl(0 0% 0% / 0.20)",
          },
          transition: "all 0.2s ease",
        }}
      >
        {isDarkMode ? <Brightness7 /> : <Brightness4 />}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;
