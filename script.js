// script.js
const apiKey = "69532650b8fa877c4e7af6700f2e7d75";

// Observer Pattern Implementation
class WeatherData {
    constructor() {
        this.observers = [];
        this.weatherState = {};
    }

    addObserver(observer) {
        this.observers.push(observer);
    }

    removeObserver(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    notifyObservers() {
        this.observers.forEach(observer => observer.update(this.weatherState));
    }

    setMeasurements(data) {
        this.weatherState = {
            temp: Math.round(data.main.temp),
            city: `${data.name}, ${data.sys.country}`,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            pressure: data.main.pressure,
            feelsLike: Math.round(data.main.feels_like),
            visibility: (data.visibility / 1000).toFixed(1),
            condition: data.weather[0].main
        };
        this.notifyObservers();
    }
}

// Factory Pattern Implementation
class WeatherReportFactory {
    static createReport(type, elementId) {
        switch(type) {
            case 'temperature':
                return new TemperatureReport(elementId);
            case 'humidity':
                return new HumidityReport(elementId);
            case 'wind':
                return new WindReport(elementId);
            case 'pressure':
                return new PressureReport(elementId);
            case 'feels-like':
                return new FeelsLikeReport(elementId);
            case 'visibility':
                return new VisibilityReport(elementId);
            default:
                throw new Error('Invalid report type');
        }
    }
}

// Observer Classes
class TemperatureReport {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
    }

    update(data) {
        this.element.textContent = `${data.temp}°C`;
    }
}

class HumidityReport {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
    }

    update(data) {
        this.element.textContent = `${data.humidity}%`;
    }
}

class WindReport {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
    }

    update(data) {
        this.element.textContent = `${data.windSpeed} km/h`;
    }
}

class PressureReport {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
    }

    update(data) {
        this.element.textContent = `${data.pressure} hPa`;
    }
}

class FeelsLikeReport {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
    }

    update(data) {
        this.element.textContent = `${data.feelsLike}°C`;
    }
}

class VisibilityReport {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
    }

    update(data) {
        this.element.textContent = `${data.visibility} km`;
    }
}

class WeatherDisplay {
    constructor() {
        this.weatherIcon = document.getElementById('weather-icon');
        this.cityName = document.getElementById('city-name');
        this.weatherContainer = document.getElementById('weather-container');
    }

    update(data) {
        this.cityName.textContent = data.city;
        this.updateWeatherIcon(data.condition);
    }

    updateWeatherIcon(condition) {
        this.weatherIcon.innerHTML = this.getIconMarkup(condition);
    }

    getIconMarkup(condition) {
        if (condition === 'Clear') {
            return '<div class="sun"></div>';
        } else if (condition === 'Clouds') {
            return '<div class="cloud"></div>';
        } else if (condition === 'Rain' || condition === 'Drizzle') {
            return `
                <div class="cloud"></div>
                <div class="rain">
                    <div class="drop"></div>
                    <div class="drop"></div>
                    <div class="drop"></div>
                    <div class="drop"></div>
                    <div class="drop"></div>
                    <div class="drop"></div>
                    <div class="drop"></div>
                </div>
            `;
        } else if (condition === 'Snow') {
            return '<div class="cloud"></div><div class="snow"></div>';
        }
        return '<div class="cloud"></div>';
    }
}

// Initialize Weather Data and Observers
const weatherData = new WeatherData();

// Create reports using factory
const reports = [
    WeatherReportFactory.createReport('temperature', 'temperature'),
    WeatherReportFactory.createReport('humidity', 'humidity'),
    WeatherReportFactory.createReport('wind', 'wind-speed'),
    WeatherReportFactory.createReport('pressure', 'pressure'),
    WeatherReportFactory.createReport('feels-like', 'feels-like'),
    WeatherReportFactory.createReport('visibility', 'visibility')
];

// Register observers
reports.forEach(report => weatherData.addObserver(report));
weatherData.addObserver(new WeatherDisplay());

// UI Elements
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

// Event Listeners
window.addEventListener('load', () => getWeather('London'));
searchBtn.addEventListener('click', () => handleSearch());
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') handleSearch();
});

function handleSearch() {
    const city = searchInput.value.trim();
    if (city) getWeather(city);
}

async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );
        
        if (!response.ok) throw new Error('City not found');
        
        const data = await response.json();
        weatherData.setMeasurements(data);
        updateBackground(data.weather[0].main);
        document.getElementById('weather-container').classList.remove('hidden');
        document.getElementById('error-message').classList.add('hidden');
    } catch (error) {
        document.getElementById('error-message').classList.remove('hidden');
        document.getElementById('weather-container').classList.add('hidden');
        console.error('Error:', error);
    }
}

function updateBackground(condition) {
    const body = document.body;
    const gradients = {
        'Clear': ['#1e90ff', '#4169e1'],
        'Clouds': ['#636363', '#a2a2a2'],
        'Rain': ['#3f4c6b', '#606c88'],
        'Drizzle': ['#3f4c6b', '#606c88'],
        'Snow': ['#757f9a', '#d7dde8'],
        'Thunderstorm': ['#232526', '#414345']
    };
    
    body.style.background = `linear-gradient(135deg, ${gradients[condition]?.[0] || '#1e3c72'}, ${gradients[condition]?.[1] || '#2a5298'})`;
}