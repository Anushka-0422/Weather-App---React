import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox() {
  const initial_URL =
    "https://images.unsplash.com/photo-1641970304222-b2b332808a4b?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let info = {
    city: "Delhi",
    country: "IN",
    feelsLike: 26.3,
    humidity: 23,
    temperature: 26.3,
    temperature_max: 26.3,
    temperature_min: 26.3,
    weather: "few clouds",
  };
  return (
    <div className="infobox">
      <h3>Weather Information - {info.weather}</h3>
      <div className="card">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            component="img"
            alt="green iguana"
            height="140"
            image={initial_URL}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}, {info.country}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component="span"
            >
              <p>Temperature: {info.temperature}&deg;C</p>
              <p>Humidity: {info.humidity}%</p>
              <p>Min Temp: {info.temperature_min}&deg;C</p>
              <p>Max Temp: {info.temperature_max}&deg;C</p>
              <p>
                The weather in {info.city} is currently <i>{info.weather}</i>{" "}
                and feels like {info.feelsLike}&deg;C.
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
