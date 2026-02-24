import { motion } from 'framer-motion';
import weatherImg from '../Images/weather.png';
import windImg from '../Images/wind.png'
import humidityImg from '../Images/humidity.png'

const MainWeatherDisplay = ({ weatherData }) => {
  console.log("Weather data:", weatherData);
  const {
    temperature,
    highTemp,
    lowTemp,
    windSpeed,
    humidity,
    precipitationProbability,
    weatherCode,
  } = weatherData;

  // Weather code map
  const weatherCodeMap = {
    200: "Thunderstorm With Light Rain",
    201: "Thunderstorm With Rain",
    202: "Heavy Thunderstorm",
    800: "Clear Sky",
    801: "Few Clouds",
    802: "Scattered Clouds",
  }

  // Weather group
  const groupMap = {
    2: "Thunderstorm",
    3: "Drizzle",
    5: "Rain",
    6: "Snow",
    7: "Atmosphere",
    8: "Clouds",
  };

  // Get weather description
  const getWeatherDescription = (code) => {
    if (!code) return "Unknown";

    return (
      weatherCodeMap[code] ||
      groupMap[Math.floor(code / 100)] ||
      "Unknown"
    );
  };

  const description = getWeatherDescription(weatherCode);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col md:flex-row w-full"
    >
      {/* Left side: Main temp and icon */}
      <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left mb-6 md:mb-0">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
          className="text-6xl md:text-8xl font-thin mb-4 flex items-center"
        >
          {Math.round(temperature)}°
          <span className="text-sm md:text-lg ml-2">H: {Math.round(highTemp)}° L: {Math.round(lowTemp)}°</span>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-2xl md:text-5xl font-semibold mb-2"
        >
          {description}
        </motion.h3>

        <p className="text-base md:text-lg text-gray-400 mb-6">
          Current weather shows {description.toLowerCase()}
        </p>
      </div>

      {/* Right side: Wind, humidity, etc. */}
      <div className="flex-1 flex flex-col sm:flex-row items-center text-center md:text-right gap-4">
        {[
          { img: weatherImg, val: `${precipitationProbability}%`, label: "Rain" },
          { img: windImg, val: `${Math.round(windSpeed)} km/h`, label: "Wind Speed" },
          { img: humidityImg, val: `${humidity}%`, label: "Humidity" }
        ].map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.05, backgroundColor: "#5a6e94" }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center bg-[#7085ae] p-4 rounded-2xl shadow-lg cursor-pointer transition-colors duration-300"
          >
            <div className="flex flex-col items-center">
              <motion.img
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: index * 0.5 }}
                className="h-20 md:h-24 object-contain"
                src={item.img}
                alt={item.label}
              />
              <span className="text-xl font-bold mt-2">{item.val}</span>
              <p className="text-xs uppercase tracking-wider font-semibold opacity-80">{item.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default MainWeatherDisplay;