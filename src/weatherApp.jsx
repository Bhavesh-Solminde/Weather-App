import SearchBox from "./searchBox.jsx";
import InfoBox from "./infoBox.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { useState } from "react";
import { Container, ThemeProvider, CssBaseline, Box } from "@mui/material";
import { useTheme } from "./ThemeContext.jsx";

export default function WeatherApp() {
  const { theme, isDarkMode } = useTheme();

  let [weatherData, setWeatherData] = useState({
    // Basic weather info
    city: "Mumbai",
    country: "IN",
    temp: 26,
    tempMin: 26,
    tempMax: 26,
    humidity: 89,
    feelsLike: 26,
    weather: "mist",
    icon: "50n",

    // Atmospheric conditions
    pressure: 1013,
    seaLevel: 1013,
    groundLevel: 1013,
    visibility: 4000,

    // Wind information
    windSpeed: 1.03,
    windDeg: 0,
    windGust: null,

    // Location and time
    coordinates: { lat: 19.076, lon: 72.8777 },
    timezone: 19800,
    sunrise: 1758501566,
    sunset: 1758545308,

    // Cloud coverage
    cloudiness: 75,

    // Additional metadata
    timestamp: Date.now() / 1000,
    weatherId: 701,
    weatherMain: "Mist",
  });

  async function getWeatherData(data) {
    setWeatherData(data);
  }
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        className="weather-app-container"
        sx={{
          minHeight: "100vh",
          background: isDarkMode
            ? "linear-gradient(135deg, rgb(10, 25, 47) 0%, rgb(23, 42, 70) 100%)"
            : "linear-gradient(135deg, rgb(240, 248, 255) 0%, rgb(233, 236, 239) 100%)",
          py: 4,
          transition: "background 0.3s ease",
        }}
      >
        <ThemeToggle />
        <Container maxWidth="sm">
          <SearchBox getWeatherData={getWeatherData} />
          <InfoBox weatherData={weatherData} />
        </Container>
      </Box>
    </ThemeProvider>
  );
}
