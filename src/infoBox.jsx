import {
  Card,
  Typography,
  Box,
  Grid,
  Divider,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import WaterIcon from "@mui/icons-material/Water";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import CloudIcon from "@mui/icons-material/Cloud";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import GrainIcon from "@mui/icons-material/Grain";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import FoggyIcon from "@mui/icons-material/Foggy";
import AirIcon from "@mui/icons-material/Air";
import CompressIcon from "@mui/icons-material/Compress";
import VisibilityIcon from "@mui/icons-material/Visibility";
import WbTwilightIcon from "@mui/icons-material/WbTwilight";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function InfoBox({ weatherData }) {
  console.log(weatherData);

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  // Utility functions for data formatting
  const getWindDirection = (degrees) => {
    const directions = [
      "N",
      "NNE",
      "NE",
      "ENE",
      "E",
      "ESE",
      "SE",
      "SSE",
      "S",
      "SSW",
      "SW",
      "WSW",
      "W",
      "WNW",
      "NW",
      "NNW",
    ];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatVisibility = (visibilityMeters) => {
    if (visibilityMeters >= 1000) {
      return `${(visibilityMeters / 1000).toFixed(1)} km`;
    }
    return `${visibilityMeters} m`;
  };

  const getWindSpeedDescription = (speed) => {
    if (speed < 1) return "Calm";
    if (speed < 5) return "Light air";
    if (speed < 12) return "Light breeze";
    if (speed < 20) return "Moderate breeze";
    if (speed < 29) return "Fresh breeze";
    if (speed < 39) return "Strong breeze";
    return "High wind";
  };

  let Thunderstorm_url =
    "https://images.unsplash.com/photo-1584267385289-81fdaa6efe7a?q=80&w=1444&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let Drizzle_url =
    "https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let Rain_url =
    "https://images.unsplash.com/photo-1574790989029-373ba6b885bb?q=80&w=1325&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let Snow_url =
    "https://images.unsplash.com/photo-1705524900023-f4509dcccb96?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let Clear_url =
    "https://images.unsplash.com/photo-1706448277931-b71b1e754949?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let Haze_url =
    "https://images.unsplash.com/photo-1751957855600-20d38995d22e?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let Hot_url =
    "https://images.unsplash.com/photo-1725610588070-ad71868a9928?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  let Cloud_url =
    "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2xvdWR5fGVufDB8fDB8fHww";
  const getWeatherData = () => {
    const weather = weatherData.weather.toLowerCase();
    const temp = weatherData.temp;
    const humidity = weatherData.humidity;

    // Primary weather detection by description
    if (weather.includes("thunderstorm") || weather.includes("thunder")) {
      return {
        backgroundUrl: Thunderstorm_url,
        icon: ThunderstormIcon,
        color: "rgb(51, 153, 255)",
      };
    }
    if (weather.includes("drizzle")) {
      return {
        backgroundUrl: Drizzle_url,
        icon: GrainIcon,
        color: "rgb(23, 162, 184)",
      };
    }
    if (weather.includes("rain")) {
      return {
        backgroundUrl: Rain_url,
        icon: GrainIcon,
        color: "rgb(23, 162, 184)",
      };
    }
    if (weather.includes("snow")) {
      return {
        backgroundUrl: Snow_url,
        icon: AcUnitIcon,
        color: "rgb(108, 117, 125)",
      };
    }
    if (weather.includes("clear") || weather.includes("sunny")) {
      return {
        backgroundUrl: Clear_url,
        icon: WbSunnyIcon,
        color: "rgb(255, 193, 7)",
      };
    }
    if (weather.includes("cloud")) {
      return {
        backgroundUrl: Cloud_url,
        icon: CloudIcon,
        color: "rgb(108, 117, 125)",
      };
    }
    if (
      weather.includes("haze") ||
      weather.includes("mist") ||
      weather.includes("fog")
    ) {
      return {
        backgroundUrl: Haze_url,
        icon: FoggyIcon,
        color: "rgb(136, 146, 176)",
      };
    }

    // Secondary detection by temperature and humidity
    if (temp > 35 || (temp > 30 && humidity < 40)) {
      return {
        backgroundUrl: Hot_url,
        icon: LocalFireDepartmentIcon,
        color: "rgb(220, 53, 69)",
      };
    }
    if (temp < 5 || (temp < 10 && humidity > 80)) {
      return {
        backgroundUrl: Snow_url,
        icon: AcUnitIcon,
        color: "rgb(108, 117, 125)",
      };
    }
    if (humidity > 85) {
      return {
        backgroundUrl: Rain_url,
        icon: GrainIcon,
        color: "rgb(23, 162, 184)",
      };
    }
    if (temp >= 20 && temp <= 30 && humidity < 60) {
      return {
        backgroundUrl: Clear_url,
        icon: WbSunnyIcon,
        color: "rgb(255, 193, 7)",
      };
    }

    // Default fallback
    return {
      backgroundUrl: Clear_url,
      icon: WbSunnyIcon,
      color: "rgb(255, 193, 7)",
    };
  };

  const { backgroundUrl, icon: WeatherIcon, color } = getWeatherData();

  return (
    <Card
      sx={{
        borderRadius: "0.5rem",
        boxShadow:
          "0px 4px 10px 0px hsl(0 0% 0% / 0.10), 0px 4px 6px -1px hsl(0 0% 0% / 0.10)",
        border: "1px solid rgb(222, 226, 230)",
        overflow: "hidden",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${backgroundUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        fontFamily: '"Inter", sans-serif',
      }}
    >
      <Box sx={{ p: 3 }}>
        {/* Main weather display */}
        <Box textAlign="center" mb={3}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            gap={1}
            mb={1}
          >
            <WeatherIcon sx={{ fontSize: 24, color: color }} />
            <Typography variant="h6" sx={{ fontWeight: 600, color: "white" }}>
              {weatherData.city}, {weatherData.country}
            </Typography>
          </Box>

          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            gap={2}
          >
            <img
              src={getWeatherIcon(weatherData.icon)}
              alt={weatherData.weather}
              style={{ width: 64, height: 64 }}
            />
            <Box>
              <Typography variant="h3" sx={{ fontWeight: 700, color: "white" }}>
                {weatherData.temp}°
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255,255,255,0.9)",
                  textTransform: "capitalize",
                }}
              >
                {weatherData.weather}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 2, borderColor: "rgba(255,255,255,0.2)" }} />

        {/* Weather details grid */}
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Box
              sx={{
                textAlign: "center",
                p: 2,
                backgroundColor: "rgba(255,255,255,0.1)",
                borderRadius: 2,
                backdropFilter: "blur(10px)",
              }}
            >
              <ThermostatIcon
                sx={{ fontSize: 24, color: "rgb(220, 53, 69)", mb: 1 }}
              />
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.8)" }}
              >
                Feels like
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, color: "white" }}>
                {weatherData.feelsLike}°C
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box
              sx={{
                textAlign: "center",
                p: 2,
                backgroundColor: "rgba(255,255,255,0.1)",
                borderRadius: 2,
                backdropFilter: "blur(10px)",
              }}
            >
              <WaterIcon
                sx={{ fontSize: 24, color: "rgb(23, 162, 184)", mb: 1 }}
              />
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.8)" }}
              >
                Humidity
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, color: "white" }}>
                {weatherData.humidity}%
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box
              sx={{
                textAlign: "center",
                p: 2,
                backgroundColor: "rgba(255,255,255,0.1)",
                borderRadius: 2,
                backdropFilter: "blur(10px)",
              }}
            >
              <ArrowDownwardIcon
                sx={{ fontSize: 24, color: "rgb(23, 162, 184)", mb: 1 }}
              />
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.8)" }}
              >
                Min
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, color: "white" }}>
                {weatherData.tempMin}°C
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box
              sx={{
                textAlign: "center",
                p: 2,
                backgroundColor: "rgba(255,255,255,0.1)",
                borderRadius: 2,
                backdropFilter: "blur(10px)",
              }}
            >
              <ArrowUpwardIcon
                sx={{ fontSize: 24, color: "rgb(255, 193, 7)", mb: 1 }}
              />
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.8)" }}
              >
                Max
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, color: "white" }}>
                {weatherData.tempMax}°C
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Additional Weather Information */}
        <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.2)" }} />

        {/* Wind Information */}
        <Box mb={3}>
          <Typography
            variant="h6"
            sx={{ color: "white", mb: 2, fontWeight: 600 }}
          >
            Wind Conditions
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={4}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 2,
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderRadius: 2,
                }}
              >
                <AirIcon
                  sx={{ fontSize: 24, color: "rgb(23, 162, 184)", mb: 1 }}
                />
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.8)" }}
                >
                  Speed
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, color: "white" }}
                >
                  {weatherData.windSpeed} m/s
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {getWindSpeedDescription(weatherData.windSpeed)}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={4}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 2,
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderRadius: 2,
                }}
              >
                <Box
                  sx={{ transform: `rotate(${weatherData.windDeg}deg)`, mb: 1 }}
                >
                  <ArrowUpwardIcon
                    sx={{ fontSize: 24, color: "rgb(40, 167, 69)" }}
                  />
                </Box>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.8)" }}
                >
                  Direction
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, color: "white" }}
                >
                  {getWindDirection(weatherData.windDeg)}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {weatherData.windDeg}°
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={4}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 2,
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderRadius: 2,
                }}
              >
                <CloudIcon
                  sx={{ fontSize: 24, color: "rgb(108, 117, 125)", mb: 1 }}
                />
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.8)" }}
                >
                  Clouds
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, color: "white" }}
                >
                  {weatherData.cloudiness}%
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Atmospheric Conditions */}
        <Accordion
          sx={{
            backgroundColor: "rgba(255,255,255,0.1)",
            color: "white",
            "&:before": { display: "none" },
            boxShadow: "none",
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
          >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Atmospheric Conditions
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box
                  sx={{
                    textAlign: "center",
                    p: 2,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    borderRadius: 2,
                  }}
                >
                  <CompressIcon
                    sx={{ fontSize: 24, color: "rgb(51, 153, 255)", mb: 1 }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    Pressure
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, color: "white" }}
                  >
                    {weatherData.pressure} hPa
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box
                  sx={{
                    textAlign: "center",
                    p: 2,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    borderRadius: 2,
                  }}
                >
                  <VisibilityIcon
                    sx={{ fontSize: 24, color: "rgb(23, 162, 184)", mb: 1 }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    Visibility
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, color: "white" }}
                  >
                    {formatVisibility(weatherData.visibility)}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Sun Times */}
        <Accordion
          sx={{
            backgroundColor: "rgba(255,255,255,0.1)",
            color: "white",
            "&:before": { display: "none" },
            boxShadow: "none",
            mt: 1,
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
          >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Sun Times
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box
                  sx={{
                    textAlign: "center",
                    p: 2,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    borderRadius: 2,
                  }}
                >
                  <WbTwilightIcon
                    sx={{ fontSize: 24, color: "rgb(255, 193, 7)", mb: 1 }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    Sunrise
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, color: "white" }}
                  >
                    {formatTime(weatherData.sunrise)}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box
                  sx={{
                    textAlign: "center",
                    p: 2,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    borderRadius: 2,
                  }}
                >
                  <NightsStayIcon
                    sx={{ fontSize: 24, color: "rgb(51, 153, 255)", mb: 1 }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    Sunset
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, color: "white" }}
                  >
                    {formatTime(weatherData.sunset)}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Location Details */}
        <Accordion
          sx={{
            backgroundColor: "rgba(255,255,255,0.1)",
            color: "white",
            "&:before": { display: "none" },
            boxShadow: "none",
            mt: 1,
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
          >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Location Details
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Box
                  sx={{
                    textAlign: "center",
                    p: 2,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    borderRadius: 2,
                  }}
                >
                  <LocationOnIcon
                    sx={{ fontSize: 24, color: "rgb(220, 53, 69)", mb: 1 }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255,255,255,0.8)", mb: 1 }}
                  >
                    Coordinates
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ fontWeight: 600, color: "white" }}
                  >
                    {weatherData.coordinates.lat.toFixed(4)}°N,{" "}
                    {weatherData.coordinates.lon.toFixed(4)}°E
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    Timezone: UTC{weatherData.timezone >= 0 ? "+" : ""}
                    {(weatherData.timezone / 3600).toFixed(0)}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
      </Box>
    </Card>
  );
}
