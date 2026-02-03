export async function fetchPHWeather(city) {
  if (!city) throw new Error("Please enter a city name");

  try {
    // Geocoding
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    if (!geoRes.ok) throw new Error("Failed to fetch location data");

    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found");
    }

    const location = geoData.results[0];

    // check if ph city
    if (location.country_code !== "PH") {
      throw new Error("This is not a Philippine city");
    }

    const { latitude, longitude, name, admin1 } = location;

    // api
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    if (!weatherRes.ok) throw new Error("Failed to fetch weather data");

    const weatherData = await weatherRes.json();

    return {
      city: name,
      province: admin1,
      latitude,
      longitude,
      temperature: weatherData.current_weather.temperature,
      wind: weatherData.current_weather.windspeed,
    };
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
}
