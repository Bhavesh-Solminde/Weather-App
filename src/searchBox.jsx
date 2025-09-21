import React from "react";
import { useState } from "react";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import { Box, Card, Typography, Alert } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  borderRadius: "0.5rem",
  boxShadow:
    "0px 4px 10px 0px hsl(0 0% 0% / 0.10), 0px 4px 6px -1px hsl(0 0% 0% / 0.10)",
  border: "1px solid rgb(222, 226, 230)",
  backgroundColor: "rgb(255, 255, 255)",
  backdropFilter: "blur(10px)",
}));

export default function SearchBox({ getWeatherData }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState("");
  let [loading, setLoading] = useState(false);
  const url = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const handleInputChange = (evt) => {
    setCity(evt.target.value);
  };
  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setError("");
    setLoading(true);
    console.log(city);
    let info = await getWeatherInfo();
    if (info) {
      getWeatherData(info);
    }
    setCity("");
    setLoading(false);
  };

  let getWeatherInfo = async () => {
    try {
      const apiUrl = `${url}?q=${city}&appid=${API_KEY}&units=metric`;
      console.log("Making API request for city:", city); // Debug: Check the city being searched

      let response = await fetch(apiUrl);
      let jsonResponse = await response.json();

      console.log("Response status:", response.status);
      console.log("Full response:", jsonResponse);

      if (response.ok) {
        let result = {
          // Basic weather info
          city: jsonResponse.name,
          country: jsonResponse.sys.country,
          temp: Math.round(jsonResponse.main.temp),
          tempMin: Math.round(jsonResponse.main.temp_min),
          tempMax: Math.round(jsonResponse.main.temp_max),
          humidity: jsonResponse.main.humidity,
          feelsLike: Math.round(jsonResponse.main.feels_like),
          weather: jsonResponse.weather[0].description,
          icon: jsonResponse.weather[0].icon,

          // Atmospheric conditions
          pressure: jsonResponse.main.pressure,
          seaLevel: jsonResponse.main.sea_level || jsonResponse.main.pressure,
          groundLevel:
            jsonResponse.main.grnd_level || jsonResponse.main.pressure,
          visibility: jsonResponse.visibility,

          // Wind information
          windSpeed: jsonResponse.wind?.speed || 0,
          windDeg: jsonResponse.wind?.deg || 0,
          windGust: jsonResponse.wind?.gust || null,

          // Location and time
          coordinates: {
            lat: jsonResponse.coord.lat,
            lon: jsonResponse.coord.lon,
          },
          timezone: jsonResponse.timezone,
          sunrise: jsonResponse.sys.sunrise,
          sunset: jsonResponse.sys.sunset,

          // Cloud coverage
          cloudiness: jsonResponse.clouds?.all || 0,

          // Additional metadata
          timestamp: jsonResponse.dt,
          weatherId: jsonResponse.weather[0].id,
          weatherMain: jsonResponse.weather[0].main,
        };
        console.log("Weather result:", result);
        setError("");
        return result;
      } else {
        console.error("API Error Details:", {
          status: response.status,
          statusText: response.statusText,
          message: jsonResponse.message,
          cod: jsonResponse.cod,
        });

        if (response.status === 401) {
          setError(
            "API Key Error: Please check if your API key is valid and activated."
          );
        } else if (response.status === 404) {
          setError("City not found. Please check the city name and try again.");
        } else {
          setError(`Error ${response.status}: ${jsonResponse.message}`);
        }
      }
    } catch (error) {
      console.error("Network Error:", error);
      setError(
        "Network error. Please check your internet connection and try again."
      );
    }
  };
  return (
    <StyledCard elevation={3}>
      <Box textAlign="center">
        <Typography
          variant="h5"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 600,
            color: "rgb(9, 30, 66)",
            fontFamily: '"Inter", sans-serif',
          }}
        >
          Weather Forecast
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          gutterBottom
          sx={{
            mb: 3,
            color: "rgb(108, 117, 125)",
            fontFamily: '"Inter", sans-serif',
          }}
        >
          Search for current weather in any city
        </Typography>

        {error && (
          <Alert
            severity="error"
            sx={{
              mt: 2,
              mb: 2,
              borderRadius: "0.5rem",
              backgroundColor: "rgb(254, 242, 242)",
              color: "rgb(220, 53, 69)",
              border: "1px solid rgb(252, 165, 165)",
              fontFamily: '"Inter", sans-serif',
              "& .MuiAlert-icon": {
                color: "rgb(220, 53, 69)",
              },
            }}
          >
            {error}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", gap: 1 }}
        >
          <TextField
            fullWidth
            label="City name"
            variant="outlined"
            value={city}
            onChange={handleInputChange}
            required
            disabled={loading}
            size="small"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "0.5rem",
                backgroundColor: "rgb(248, 249, 250)",
                fontFamily: '"Inter", sans-serif',
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgb(0, 123, 255)",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgb(0, 123, 255)",
                  borderWidth: "2px",
                },
              },
              "& .MuiInputLabel-root": {
                fontFamily: '"Inter", sans-serif',
                color: "rgb(108, 117, 125)",
              },
            }}
          />
          <Button
            variant="contained"
            type="submit"
            disabled={loading}
            sx={{
              minWidth: 100,
              borderRadius: "0.5rem",
              textTransform: "none",
              fontWeight: 500,
              fontFamily: '"Inter", sans-serif',
              backgroundColor: "rgb(0, 123, 255)",
              color: "rgb(255, 255, 255)",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "rgb(0, 105, 217)",
                boxShadow:
                  "0px 4px 10px 0px hsl(0 0% 0% / 0.10), 0px 2px 4px -1px hsl(0 0% 0% / 0.10)",
                transform: "translateY(-1px)",
              },
              "&:disabled": {
                backgroundColor: "rgb(108, 117, 125)",
                color: "rgb(255, 255, 255)",
                opacity: 0.6,
              },
            }}
          >
            {loading ? "Loading..." : "Search"}
          </Button>
        </Box>
      </Box>
    </StyledCard>
  );
}
