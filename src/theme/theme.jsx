import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1e3a8a",
    },
    secondary: {
      main: "#dc2626", 
    },
    warning: {
      main: "#facc15", 
    },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
