import { Container, Box, Stack, Grid, Button, Paper, Typography } from "@mui/material";
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/Weather";
import WeatherMap from "./components/WeatherMap";
import HeroSection from "./components/HeroSection";
import { fetchPHWeather } from "./services/WeatherService";
import "leaflet/dist/leaflet.css";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const exampleCities = ["Manila", "Cebu", "Davao", "Baguio", "Iloilo"];

  async function handleSearch(searchCity) {
    const c = searchCity || city;
    if (!c) {
      setError("Please enter a city");
      setWeather(null);
      return;
    }
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const data = await fetchPHWeather(c);
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3a8a, #8b250cff, #facc15)",
        py: 8,
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="flex-start">
          {/* Left */}
          <Grid item xs={12} md={6}>
            <HeroSection />
          </Grid>

          {/* Right*/}
         <Grid item xs={12} md={6}>
  <Stack spacing={2} alignItems={{ xs: "center", }}>
    {/* search bar */}
    <Paper
      elevation={3}
      sx={{ p: 2, borderRadius: 3, backgroundColor: "white", width: "100%" }}
    >
      <SearchBar city={city} setCity={setCity} onSearch={() => handleSearch()} />
    </Paper>

    {/* err */}
    {error && (
      <Typography color="white" sx={{ mt: 0, textAlign: { xs: "center", md: "left" } }}>
        {error}
      </Typography>
    )}

    {/* ex city buttons */}
    {!weather && (
      <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
        {exampleCities.map((c) => (
          <Button
            key={c}
            variant="contained"
            color="secondary"
            size="small"
            onClick={() => handleSearch(c)}
          >
            {c}
          </Button>
        ))}
      </Stack>
    )}

    {/*  results*/}
    {weather && (
      <Stack direction="column" spacing={2} sx={{ mt: 3, width: "100%" }}>
        <WeatherCard weather={weather} />
        <WeatherMap
          lat={weather.latitude}
          lon={weather.longitude}
          city={weather.city}
          sx={{ height: 300 }}
        />
      </Stack>
    )}
  </Stack>
</Grid>
       
        </Grid>
      </Container>
    </Box>
  );
}
