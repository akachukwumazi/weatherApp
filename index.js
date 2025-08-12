const submitButton = document.getElementById("submit");
const weatherContainer = document.getElementById("WeatherDisplay");
const city = document.getElementById("city");

let result;


navigator.geolocation.getCurrentPosition(
  function (position) {
    latitude = position.coords.latitude;
    longitude = position.coords.longitude;
     setTime(latitude, longitude);
     console.log("Latitude:", latitude);
     console.log("Longitude:", longitude);
  },
  function (error) {
    console.error("Error getting location:", error.message);
  },
   {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0
  }
);

function setTime(latitude, longitude) {
  const modal = document.getElementById("modal");
  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.add("scale-0");
    weather(latitude, longitude);
    // You can also redirect to another page if needed
    // window.location.href = "https://google.com";
  }, 5000);
}




async function weather(latitude, longitude) {
  if (!latitude || !longitude) {
    document.getElementById("weather-container").innerHTML =
      "<p>Error: Unable to retrieve location.</p>";
    return;
  }
  const url = `https://api.weatherapi.com/v1/current.json?key=2abf466e4850447c94575715250708&q=${latitude}, ${longitude}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    displayWeatherData(result);
    console.log(result);
  } catch (error) {
    console.error("Fetch error:", error);
    document.getElementById("weather-container").innerHTML =
      "<p>Error: Unable to fetch weather data.</p>";
  }
}

function displayWeatherData(data) {
  // result = JSON.parse(data);
  result = data;
  // console.log(result);
  if (!result ) {
    document.getElementById("weather-container").innerHTML =
      "<p>Error: Invalid weather data received.</p>";
    return;
  } else {
    document.getElementById("weather-container").innerHTML = `
      <h2 class="font-bold text-zinc-500">Weather in ${result.location.name}</h2>
      <p class="font-bold text-zinc-500">Temperature: ${result.current.temp_c}°C</p>
      <p class="font-bold text-zinc-500">Condition: ${result.current.condition.text}</p>
      <p class="font-bold text-zinc-500">Humidity: ${result.current.humidity}%</p>
      <p class="font-bold text-zinc-500">Wind Speed: ${result.current.wind_kph} kph</p>
      <p class="font-bold text-zinc-500">Last Updated: ${result.current.last_updated.split(" ")[1]}</p>
      <p class="font-bold text-zinc-500">localtime: ${result.location.localtime.split(' ')[1]}</p>
      <img class="w-52  " src="${result.current.condition.icon}" alt="${result.current.condition.text}">
    `;  
  }
}



function setTim(cityValue) {
  const modal = document.getElementById("modal");
  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.add("scale-0");
    searchweather(cityValue);
   
  }, 5000);
}




submitButton.addEventListener("click", (e) => {
  e.preventDefault();
  let cityValue = city.value;
  const modal = document.getElementById("modal");
  modal.classList.remove("scale-0");
  setTim(cityValue);
  submitButton.classList.add("hidden");
  // searchweather(cityValue)
});


async function searchweather(cityValue) {
  if (!cityValue) {
    document.getElementById("WeatherDisplay").innerHTML = `
    <p class="font-bold text-xl text-red-500">please input a city name ...</p>
    `    
    city.classList.add("border","border-red-500")
    return
  }

 const url = `https://api.weatherapi.com/v1/current.json?key=2abf466e4850447c94575715250708&q=${cityValue}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    displayWeathersearch(result);
  } catch (error) {
    console.error("Fetch error:", error);
    document.getElementById("WeatherDisplay").innerHTML =
      "<p>Error: Unable to fetch weather data.</p>";
  }

} 


function displayWeathersearch(data) {
  
  result = data;
  console.log(result);
  

  if (!result ) {
    document.getElementById("WeatherDisplay").innerHTML =
    "<p>Error: Invalid weather data received.</p>";
    return;
  } else {
    document.getElementById("WeatherDisplay").innerHTML = `
     <h1 class="font-bold text-zinc-500"> Wether in ${result.location.country}</h1>
    <h2 class="font-bold text-zinc-500">Weather in ${result.location.name}</h2>
    <p class="font-bold text-zinc-500">Temperature: ${result.current.temp_c}°C</p>
    <p class="font-bold text-zinc-500">Condition: ${result.current.condition.text}</p>
    <p class="font-bold text-zinc-500">Humidity: ${result.current.humidity}%</p>
    <p class="font-bold text-zinc-500">Wind Speed: ${result.current.wind_kph} kph</p>
    <p class="font-bold text-zinc-500">Last Updated: ${result.current.last_updated.split(" ")[1]}</p>
    <p class="font-bold text-zinc-500">localtime: ${result.location.localtime.split(' ')[1]}</p>
    <img class="w-52  " src="${result.current.condition.icon}" alt="${result.current.condition.text}">
    `;  
  }
}



city.addEventListener("input", () =>{
  submitButton.classList.remove("hidden")
  city.classList.remove("border","border-red-500")
  document.getElementById("WeatherDisplay").innerHTML =" ";
} );







// function setTime() {
//   setTimeout(() => {
//      window.location.href = "https://google.com";
//   }, 10000);
// }