import { Card, CardContent, Typography, Stack } from "@mui/material";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import AirIcon from "@mui/icons-material/Air";

function Weather({ weather }) {
  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h6">
          {weather.city}, {weather.province}
        </Typography>

        <Stack direction="row" spacing={2} mt={2}>
          <WbSunnyIcon color="warning" />
          <Typography>{weather.temperature}°C</Typography>
        </Stack>

        <Stack direction="row" spacing={2} mt={1}>
          <AirIcon color="primary" />
          <Typography>{weather.wind} km/h wind</Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default Weather;
