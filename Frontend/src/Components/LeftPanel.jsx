import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WeatherIcon from './WeatherIcon';
import MapRadar from './MapRadar';

// Function to get status based on wind speed
const getStatus = (windSpeed) => {
  if (windSpeed > 30) {
    return { text: 'Dangerous', color: 'text-red-500', gradient: 'from-red-500', width: '100%' };
  } else if (windSpeed > 15) {
    return { text: 'Warning', color: 'text-yellow-500', gradient: 'from-yellow-500', width: '60%' };
  }
  return { text: 'Good', color: 'text-green-500', gradient: 'from-green-500', width: '30%' };
};

const LeftPanel = ({ weatherData, location }) => {
  // Get status
  const status = weatherData 
    ? getStatus(weatherData.windSpeed) 
    : { text: 'Loading...', color: 'text-gray-400', gradient: 'from-gray-400', width: '0%' };

  return (
    <div className="h-full flex flex-col">
      {/* Header with Pulsing Status */}
      <div className="flex justify-between items-center mb-6">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold bg-linear-to-r from-white to-gray-400 bg-clip-text text-transparent"
        >
          <spna className="text-cyan-400">Weather</spna>Now
        </motion.h1>
        <div className="relative flex items-center space-x-2">
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-2.5 h-2.5 bg-green-500 rounded-full"
          />
          <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">Live</p>
        </div>
      </div>

      <div className="grow flex flex-col justify-between space-y-4">
        {/* Main Weather Condition Card */}
        <AnimatePresence mode="wait">
          {weatherData && (
            <motion.div 
              key="condition-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ y: -5 }}
              className="bg-gray-800/50 backdrop-blur-md border border-white/10 rounded-3xl p-6 flex flex-col items-center text-center shadow-xl"
            >
              <motion.div 
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="mb-2"
              >
                <WeatherIcon weatherCode={weatherData.weatherCode} className="text-8xl text-yellow-400 filter drop-shadow-[0_0_15px_rgba(250,204,21,0.4)]" />
              </motion.div>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`text-sm font-bold tracking-tighter uppercase ${status.color}`}
              >
                Safety: {status.text}
              </motion.p>

              {/* Animated Progress Bar */}
              <div className="h-1.5 w-full bg-gray-700/50 rounded-full mt-4 overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: status.width }}
                  transition={{ duration: 1.5, ease: "circOut" }}
                  className={`h-full bg-linear-to-r ${status.gradient} via-yellow-400 to-red-500`}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Map Section with Frame Animation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800/50 backdrop-blur-md border border-white/10 rounded-3xl p-4 flex flex-col items-center grow shadow-2xl overflow-hidden"
        >
          <p className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-widest">Radar View</p>
          <div className="w-full bg-gray-900 rounded-2xl flex items-center justify-center grow overflow-hidden relative border border-white/5">
            {weatherData ? (
              <motion.div 
                initial={{ filter: 'grayscale(100%)', opacity: 0 }}
                animate={{ filter: 'grayscale(0%)', opacity: 1 }}
                transition={{ duration: 1 }}
                className="h-full w-full"
              >
                <MapRadar
                  latitude={weatherData.latitude}
                  longitude={weatherData.longitude}
                  locationName={weatherData.locationName}
                />
              </motion.div>
            ) : (
              <motion.div 
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="flex flex-col items-center"
              >
                <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-2" />
                <p className="text-[10px] text-gray-500 uppercase font-bold">Calibrating Map...</p>
              </motion.div>
            )}
          </div>
          <motion.p 
            key={location}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm mt-3 font-medium text-gray-300 flex items-center"
          >
            <span className="mr-2 text-blue-500">📍</span> {location}
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default LeftPanel;