import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox() {
  const [city, setCity] = useState("");
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "fe7eb4e4062e48d66e12674350a1b3cd";

  let getWeatherInfo = async (cityName) => {
    let response = await fetch(
      `${API_URL}?q=${cityName}&appid=${API_KEY}&units=metric`,
    );

    let jsonResponse = await response.json();
    let result = {
      city: jsonResponse.name,
      country: jsonResponse.sys.country,
      temperature: jsonResponse.main.temp,
      temperature_min: jsonResponse.main.temp_min,
      temperature_max: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };
    console.log(result);
  };

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    console.log(city);
    setCity("");
    getWeatherInfo(city);
  };

  return (
    <div className="searchbox">
      <h3>Search for the weather in a city</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br></br>
        <br></br>
        <Button variant="contained" type="submit">
          Submit
        </Button>
      </form>
    </div>
  );
}
