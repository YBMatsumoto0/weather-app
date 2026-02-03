import { Box, Stack, Typography } from "@mui/material";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import CloudIcon from "@mui/icons-material/Cloud";
import UmbrellaIcon from "@mui/icons-material/Umbrella";

export default function HeroSection() {
  return (
    <Box sx={{ textAlign: { xs: "center", md: "left" }, color: "white" }}>
      <Stack
        direction="row"
        spacing={2}
        justifyContent={{ xs: "center", md: "flex-start" }}
        sx={{ mb: 3 }}
      >
        <WbSunnyIcon sx={{ fontSize: 60, color: "#facc15" }} />
        <CloudIcon sx={{ fontSize: 60, color: "#ffffff" }} />
        <UmbrellaIcon sx={{ fontSize: 60, color: "#dc2626" }} />
      </Stack>
      <Typography variant="h3" gutterBottom>
        Philippines Weather Dashboard
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 4 }}>
        Stay updated on temperature, wind speed, and current conditions in your city.
      </Typography>
      <Box>
        <Typography variant="h6" gutterBottom>
          Did you know?
        </Typography>
        <Typography variant="body1">
          The Philippines is an archipelago with over 7,600 islands, making it one of the largest in the world!
        </Typography>
      </Box>
    </Box>
  );
}
