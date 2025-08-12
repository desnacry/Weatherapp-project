/* import { defineStore } from 'pinia';
import axios from 'axios'
export const weatherDataStore = defineStore('weather11', {
    state: () => ({
  data: {},

  temp: '',
 description: '',
 humidity: '',
 windSpeed: '',
 weatherIcon: ''


  }),
   actions: {
     getweather(city) {
        axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=c7b06eed0c3aeabf34ada553f69feb99`)
        .then((result) => {
            this.data = result
            console.log(this.data)
            this.description = this.data.weather[0].description
            this.humidity = this.data.main.humidity
            this.temp = Math.round(this.data.main.temp)
            this.windSpeed = Math.round(this.data.wind.speed)

        })
      }
    }
   }
); */