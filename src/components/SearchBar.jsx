import { TextField, Button, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function SearchBar({ city, setCity, onSearch }) {
  return (
    <Stack direction="row" spacing={2}>
      <TextField
        fullWidth
        label="PH City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <Button
        variant="contained"
        color="secondary"
        onClick={onSearch}
        startIcon={<SearchIcon />}
      >
        Search
      </Button>
    </Stack>
  );
}

export default SearchBar;
