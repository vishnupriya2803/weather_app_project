# Weather App  

A simple weather web application built with HTML, CSS, and JavaScript that fetches real-time weather data using the OpenWeatherMap API. The app dynamically updates the background based on current weather conditions.  

---

## Problem Statement  
Create a weather web page that fetches information from the OpenWeather API and provides a toggle-based background change according to weather conditions.  

---

##  Features  
-  Search weather by city name 
-  Displays temperature, weather condition, and city
-  Dynamic background changes based on weather (Clear, Cloudy, Rainy, Snowy, Thunderstorm)  
-  Uses async/await for smooth API handling  

---

##  Algorithm  
1. Create an HTML page.  
2. Add a JavaScript file.  
3. Fetch weather details of a location using OpenWeatherMap API with city name.  
4. Wait for the response and convert it to JSON format.  
5. If valid, update UI with city name, temperature, and condition.  
6. Change background dynamically based on weather type.  
7. Style the page using CSS.  

---

##  Pseudocode  
BEGIN  
  DISPLAY heading "Weather App"  
  DISPLAY input field + button  
  ON button click → call app()  

FUNCTION app():  
  GET city name input  
  CALL OpenWeatherMap API  
  IF response valid:  
     UPDATE city, temp, weather  
     CHANGE background based on weather type  
  ELSE:  
     SHOW "City not found"  

END FUNCTION  
END  
