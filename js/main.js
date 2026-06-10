const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

const weatherResult =
document.getElementById("weatherResult");

const API_KEY =
"53e7edf7256019a84e66a49b72d1db01";

searchBtn.addEventListener(
    "click",
    getWeather
);

cityInput.addEventListener(
    "keypress",
    e => {

        if(e.key === "Enter"){
            getWeather();
        }

    }
);

async function getWeather(){

    const city =
    cityInput.value.trim();

    if(city === ""){
        return;
    }

    try{
        weatherResult.innerHTML = `
            <p>Loading...</p>
        `;
        const response =
        await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if(!response.ok){
            throw new Error(
                "City not found"
            );
        }

        const data =
        await response.json();

        displayWeather(data);

    }catch(error){

        weatherResult.innerHTML =
        `<p>${error.message}</p>`;
    }
}

function displayWeather(data){

    weatherResult.innerHTML = `

        <h2>${data.name}</h2>

        <img
            class="weather-icon"
            src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
        >

        <p>
            Temperature:
            ${data.main.temp}°C
        </p>

        <p>
            Humidity:
            ${data.main.humidity}%
        </p>

        <p>
            Wind:
            ${data.wind.speed} m/s
        </p>

        <p>
            ${data.weather[0].description}
        </p>

    `;
}