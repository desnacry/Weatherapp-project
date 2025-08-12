<template>
  <body>
    <div class="wrapper">
      <div class="search-box">
        <img :src="imageUrl2" alt="Maps">
        <input type="text" v-model="city" placeholder="Enter your location" />
        <button @click="getweather()"> <img :src="imageUrl1" :class="'Search'" alt="Search"> </button>
      </div>

      <div class="weather-box">
        <img v-if="info != null" :src="getWeatherIcon(info.weather[0].icon)" :class="'Icon'">
        <p class="temp" v-if="info != null">{{ Math.round(info.main.temp)}}<span>°C</span></p>
        <p class="description" v-if="info != null">{{info.weather[0].description}}</p>
      </div>

      <div class="weather-details">
        <div class="Humidity">
          <p v-if="info != null"> {{ info.main.humidity}}<span>%</span>
            <p1>Humidity</p1> 
            <img :src="imageUrl3" :class="'Humiditys'" alt="Humiditys"> </p>
        </div>
        <div class="Speed">
          <p v-if="info != null"> {{ Math.round(info.wind.speed)}}<span>Km/h</span>
            <p1>Wind Speed</p1> 
            <img :src="imageUrl4" :class="'Windds'" alt="Windds"> </p>
        </div>
      </div>
    </div>
  </body>
</template>

<script>
import logo from '../assets/search.png';
import map from '../assets/mapsicon.png';
import humid from '../assets/humidityicon.png';
import windd from '../assets/windicon.png';

import clear from '../assets/clear.png';
import cloud from '../assets/cloud.png';
import brcloud from '../assets/brcloud.png';
import rain from '../assets/rain.png';
import storm from '../assets/storm.png';
import snow from '../assets/snow.png';
import mist from '../assets/mist.png';

import axios from 'axios';

export default {
  data() {
    return {
      city: '',
      info: null,
      imageUrl1: logo,
      imageUrl2: map,
      imageUrl3: humid,
      imageUrl4: windd,

      weatherIcons: [
        { 
          id: "01d", src: clear 
        },
        { 
          id: "02d", src: cloud 
        },
        { 
          id: "03d", src: cloud 
        },
        { 
          id: "04d", src: brcloud 
        },
        { 
          id: "09d", src: rain 
        },
        { 
          id: "10d", src: rain 
        },
        { 
          id: "11d", src: storm 
        },
        { 
          id: "13d", src: snow 
        },
        { 
          id: "50d", src: mist 
        },
        { 
          id: "01n", src: clear 
        },
        { 
          id: "02n", src: cloud 
        },
        { 
          id: "03n", src: cloud 
        },
        { 
          id: "04n", src: brcloud 
        },
        { 
          id: "09n", src: rain 
        },
        { 
          id: "10n", src: rain 
        },
        { 
          id: "11n", src: storm 
        },
        { 
          id: "13n", src: snow 
        },
        { 
          id: "50n", src: mist 
        }
      ]
    }
  },

  methods: {
    getweather() {
      axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${this.city}&units=metric&appid=c7b06eed0c3aeabf34ada553f69feb99`)
        .then(res => {
          this.info = res.data;
        });
    },

    getWeatherIcon(iconId) {
      const icon = this.weatherIcons.find(item => item.id === iconId);
      return icon ? icon.src : '';  
    }
  }
}
</script>


<style scoped>
body{
  margin: 0;
    padding: 0;
    border: 0;
    outline: none;
    box-sizing: border-box;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgb(3,116,115);
    background: radial-gradient(circle, rgba(3,116,115,1) 32%, rgba(28,42,129,1) 100%);
    
}

.wrapper {
  position: relative;
    width: 400px;
    height: 590px;
    background: #fff;
    padding: 28px 32px;
    overflow: hidden;
    border-radius: 18px;
    font-family: 'Roboto', sans-serif;
    transition: 0.6s ease-out;
    
}

.search-box{
    width: 100%;
    height: min-content;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.search-box input{
    color: #06283D;
    width: 80%;
    font-size: 24px;
    font-weight: 500;
    text-transform: uppercase;
    padding-left: 10px;
    background: transparent;
    border: 0;
    outline: none;
}



.search-box input::placeholder{
    font-size: 20px;
    font-weight: 500;
    color: #06283D;
    text-transform: capitalize;
    
}

.search-box button{
    cursor: pointer;
    width: 50px;
    height: 50px;
    color: #06283D;
    background: #dff6ff;
    border-radius: 50%;
    font-size: 22px;
    transition: 0.4s ease;
    border: 0;
}

.search-box button:hover{
    color: #fff;
    background: #06283D;
}

.search-box i{
    position: absolute;
    color: #06283D;
    font-size: 28px;
}

.weather-box{
    text-align: center;
}

.weather-box .temp{
    position: relative;
    color: #06283D;
    font-size: 4rem;
    font-weight: 800;
    margin-top: -5px;
}

.weather-box .temp span{
    position: absolute;
    margin-left: 4px;
    font-size: 1.5rem;
}

.weather-box .description{
    color: #06283D;
    font-size: 22px;
    font-weight: 500;
    text-transform: capitalize;
}

.weather-details{
    width: 100%;
    display: flex;
    justify-content: space-between;
    margin-top: 30px;
}

.weather-details .Humidity, .weather-details .Speed{
    display: flex;
    align-items: center;
    width: 50%;
    height: 100px;
}

.weather-details .Humidity{
    padding-left: 20px;
    justify-content: flex-start;
    color: #06283D;
    font-size: 22px;
    font-weight: 500;
}

.weather-details .Speed{
    padding-right: 20px;
    justify-content: flex-end;
    color: #06283D;
    font-size: 22px;
    font-weight: 500;
}

.weather-details .Speed p1 {
    color: #06283D;
    font-size: 14px;
    font-weight: 500;
    display: block;
    margin-top: -5px;
}

.weather-details .Humidity p1 {
    color: #06283D;
    font-size: 14px;
    font-weight: 500;
    display: block;
    margin-top: -5px;
}

.Search {
  transition: filter 0.3s ease;
  margin-top: 8px;
}

.Search:hover {
  filter: invert(100%);
}
.Humiditys {
  position: absolute;
  top: 510px;
  left: 21px;
}
.Windds {
  position: absolute;
  top: 510px;
  left: 235px;
}

.Icon {
  width: 60%;
  margin-top: 30px;
}
</style>