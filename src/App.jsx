import { useState } from "react";
import "./App.css"
import axios from 'axios'
import Navbar from "./Components/Navbar/Nav";
import Card from "./Components/Card/Card";



function App(){

  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

   async function Apidata(e){
    e.preventDefault()
   try{
    const API_KEY = "25aab6a31155b16a04401f930485ebee"; // Replace with your actual API key
    const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
    setWeatherData(res.data);
    console.log(res.data)
   }
   catch(err){
    alert("something went wrong, try again later")
   }

   }
  return(
    <div>
      <Navbar/>
     <form onSubmit={Apidata}>
        <div className="InputContainer">
          <input placeholder="Search.." id="input" className="input" name="text" type="text" onChange={(e) => setCity(e.target.value)} />
        </div>
      <br />
      <button type="submit">Search</button>
      <Card/>
     </form>
    {weatherData && (
  <div className="weather-card">
    <h2 className="city-name">
      {weatherData.name}, {weatherData.sys.country}
    </h2>

    <div className="temp">
      {weatherData.main.temp}°C
    </div>

    <div className="details">
      <p>🌬 Wind Speed: {weatherData.wind.speed} km/h</p>
      <p>💧 Humidity: {weatherData.main.humidity}%</p>
      <p>🌡 Pressure: {weatherData.main.pressure} hPa</p>
    </div>
  </div>
)}
 
    </div>
  )
}
export default App;