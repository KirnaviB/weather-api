const express = require('express');
const app = express();

// Mock weather data
const weatherData = {
  london: { temp: 15, condition: 'Rainy' },
  paris: { temp: 20, condition: 'Sunny' },
  tokyo: { temp: 18, condition: 'Cloudy' }
};

// Today's weather (hardcoded)
app.get('/weather', (req, res) => {
  res.json({
    city: 'Ahmedabad',
    temperature: 27,
    condition: 'Cloudy'
  });
});

// Weather summary (challenge)
app.get('/weather/summary', (req, res) => {
  const temps = Object.values(weatherData).map(w => w.temp);
  const avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length;

  res.json({
    averageTemperature: avgTemp
  });
});

// Weather by city
app.get('/weather/:city', (req, res) => {
  const city = req.params.city.toLowerCase();
  const data = weatherData[city];

  if (!data) {
    return res.status(404).json({
      error: 'City not found'
    });
  }

  res.json({
    city,
    temperature: data.temp,
    condition: data.condition
  });
});

// 3-day forecast
app.get('/forecast', (req, res) => {
  res.json([
    { day: 'Monday', temp: 30, condition: 'Sunny' },
    { day: 'Tuesday', temp: 23, condition: 'Cloudy' },
    { day: 'Wednesday', temp: 18, condition: 'Rainy' }
  ]);
});

app.listen(3000, () => {
  console.log('Weather API running on port 3000');
});
