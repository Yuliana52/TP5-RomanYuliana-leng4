import React, { useEffect, useState } from "react";
import "./Api.css";

function Api() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    // Coordenadas de Salta Capital
    fetch("https://api.open-meteo.com/v1/forecast?latitude=-24.7883&longitude=-65.4105&current_weather=true")
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener el clima");
        return res.json();
      })
      .then((data) => {
        setWeather(data.current_weather);
      })
      .catch(() => setError("No se pudo cargar el clima."));
  }, []);

  return (
    <div className="api-container">
      <h2>🌤️ Clima Actual en Salta Capital</h2>

      {error && <p className="error">{error}</p>}
      {!error && !weather && <p>Cargando datos...</p>}

      {weather && (
        <div className="weather-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1163/1163661.png"
            alt="icono del clima"
          />
          <h3>Temperatura: {weather.temperature}°C</h3>
          <p>💨 Viento: {weather.windspeed} km/h</p>
          <p>🧭 Dirección: {weather.winddirection}°</p>
          <p>🕒 Hora local: {weather.time}</p>
        </div>
      )}
    </div>
  );
}

export default Api;
