const cityInput = document.querySelector(".city-input");
const searchBtn = document.querySelector(".search-btn");
const searchCitySection = document.querySelector(".search-city")
const weatherInfoSection = document.querySelector("weather-info")
const notFoundSection = document.querySelector(".not-found");
const apiKey = '2b4d9e8736d2cdc2a89aafe43511f20e';

searchBtn.addEventListener('click', () => {
        if(cityInput.value.trim != ''){
           updateWeatherInfo(cityInput.value);
           cityInput.value = '';
           cityInput.blur();   
    }
})

cityInput.addEventListener('keydown', (event) => {
    if(event.key == 'Enter' && 
        cityInput.value.trim != ''
    ){
           updateWeatherInfo(cityInput.value);
           cityInput.value = '';
           cityInput.blur(); 
    }
})

    async function getFatchData(endPoint, city){
       const apiURL = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`;

       const response = await fetch(apiURL)
       return response.json();
}

     function updateWeatherInfo(city){
        const weatherData = getFatchData('weather', city)
        
        if(weatherData.weatherData !== 200){
            showDisplaySection(notFoundSection);
        }       
}

function showDisplaySection(section){
    
}