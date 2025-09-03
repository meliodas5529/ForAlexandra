const weatherData = {
  "Москва": weather("+18°C", "Солнечно", "☀️", "65%", "3 м/с", 
    "Пн:+20°C:🌤", "Вт:+17°C:🌧", "Ср:+19°C:☁️", "Чт:+16°C:⛈", "Пт:+21°C:🌤"),
  
  "Санкт-Петербург": weather("+15°C", "Облачно", "☁️", "78%", "5 м/с", 
    "Пн:+16°C:☁️", "Вт:+14°C:🌧", "Ср:+15°C:🌧", "Чт:+13°C:☁️", "Пт:+17°C:🌤"),
  
  "Новосибирск": weather("+12°C", "Дождь", "🌧", "82%", "4 м/с", 
    "Пн:+11°C:🌧", "Вт:+10°C:🌧", "Ср:+13°C:☁️", "Чт:+14°C:🌤", "Пт:+16°C:☀️")
};

function weather(temp, desc, icon, humidity, wind, ...forecast) {
  return {
    current: { temp, desc, icon, humidity, wind },
    forecast: forecast.map(day => {
      const [dayName, temp, icon] = day.split(':');
      return { day: dayName, temp, icon };
    })
  };
}

    function updateWeather(city) {
      const data = weatherData[city];
      if (!data) return;
      document.querySelector('.city-name').textContent = city;
      document.querySelector('.temperature').textContent = data.current.temp;
      document.querySelector('.weather-desc').textContent = data.current.desc;
      document.querySelector('.weather-icon').textContent = data.current.icon;
      document.querySelector('.details').textContent = `Влажность: ${data.current.humidity} | Ветер: ${data.current.wind}`;
      
      const forecastCards = document.querySelectorAll('.forecast-card');
      data.forecast.forEach((dayData, index) => {
        if (forecastCards[index]) {
          forecastCards[index].querySelector('.day').textContent = dayData.day;
          forecastCards[index].querySelector('.forecast-icon').textContent = dayData.icon;
          forecastCards[index].querySelector('.forecast-temp').textContent = dayData.temp;
        }
      });
    }

    document.querySelectorAll('.favorite-item').forEach(item => {
      item.addEventListener('click', function(e) {
        if (e.target.classList.contains('favorite-remove')) return;
        
        const cityName = this.querySelector('span').textContent;
        updateWeather(cityName);
      });
    });

    const themeToggle = document.querySelector('.theme-toggle');
    themeToggle.addEventListener('click', function() {
      document.body.classList.toggle('dark');

      if (document.body.classList.contains('dark')) {
        this.textContent = '☀️';
      } else {
        this.textContent = '🌙';
      }
    });

    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    
    searchBtn.addEventListener('click', function() {
      const city = searchInput.value.trim();
      if (city && weatherData[city]) {
        updateWeather(city);
      } 
    });
    
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        searchBtn.click();
      }
    });
