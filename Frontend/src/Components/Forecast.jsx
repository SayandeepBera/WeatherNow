import React from 'react';
import WeatherIcon from './WeatherIcon';
import windIcon from '../Images/nature.png';

const Forecast = ({ dailyForecast }) => {
  const dayLabels = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  if (!dailyForecast || dailyForecast.length === 0) {
    return null;
  }

  return (
    <div className="flex overflow-x-auto md:overflow-x-visible md:justify-between md:items-center w-full px-2 md:px-4 mt-6 space-x-4 md:space-x-0">
      {dailyForecast.map((day, index) => (
        <div key={index} className="flex flex-col items-center text-center shrink-0 w-24 md:w-auto">
          <p className="text-xs md:text-sm text-gray-400 mb-2">{dayLabels[new Date(day.date).getDay()]}</p>
          <div className="text-lg md:text-2xl font-bold flex flex-col items-center">
            <span>{Math.round(day.highTemp)}°</span>
            <span className="text-xs md:text-sm text-gray-400">{Math.round(day.lowTemp)}°</span>
          </div>
          
          <WeatherIcon weatherCode={day.weatherCode} size="text-2xl" />
          
          <div className="flex items-center text-sm mt-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path d="M11 3a1 1 0 100 2h3a1 1 0 100-2h-3z" />
              <path fillRule="evenodd" d="M.5 9.5a1 1 0 011-1h17a1 1 0 110 2H1.5a1 1 0 01-1-1zM2 13a1 1 0 011-1h14a1 1 0 110 2H3a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            <span>{Math.round(day.precipitationProbability)}%</span>
          </div>
          
          <div className="flex items-center text-sm mt-1">
            <img src={windIcon} />
            <span>{Math.round(day.windSpeed)} km/h</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Forecast;