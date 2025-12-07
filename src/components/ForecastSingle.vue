<script setup lang="ts">
import {SearchData,WeatherDataType} from '../types';
import { computed, PropType } from 'vue'

const props = defineProps({
  data: {
    type:  Object as PropType<WeatherDataType>,
    required: true,
  },
  
});
//console.log(props.data.weather)

const weatherIcon = computed(() => {
  const w = props.data.weather?.toLowerCase() || "";

  if (w.includes("clouds")) return "/icons/cloudy.png";
  if (w.includes("drizzle")) return "/icons/rain.png";
  if (w.includes("snow")) return "/icons/snow.png";
  if (w.includes("sun") || w.includes("clear")) return "/icons/sun.png";

  return "/icons/weather.png"; // fallback
});
const icon_url = "https://openweathermap.org/img/wn/"+props.data.weatherIcon +"@2x.png"
</script>
<template>
  <div 
    class="box mt-5 is-flex is-align-items-center is-justify-content-space-between"
    style="max-width: 1000px; margin: auto; gap: 2rem;"
  >
  
    <!-- LEFT: Weather Icon -->
    <div class="is-flex is-align-items-center" style="gap: 1rem;">
      <figure class="image is-64x64">
        <!-- {{ data.weather }}
        <img :src="weatherIcon" alt="Weather icon"> -->
        <img :src="icon_url">
      </figure>

      <!-- City + Temperature -->
      <div>
        <p class="title is-4 m-0">
          {{ data.city }} 
          <span class="tag is-info is-light">{{ data.country }}</span>
        </p>
        <p class="title is-3 m-0">{{ (data.temperature-273).toFixed(2) }}°C</p>
      </div>
    </div>

    <!-- RIGHT: Weather Stats -->
    <div class="is-flex is-align-items-center" style="gap: 2rem;">

      <div class="has-text-centered">
        <p class="heading">Humidity</p>
        <p class="title is-6">{{ data.humidity }}%</p>
      </div>

      <div class="has-text-centered">
        <p class="heading">Wind</p>
        <p class="title is-6">{{ data.wind_speed }} m/s</p>
      </div>

      <div class="has-text-centered">
        <p class="heading">Pressure</p>
        <p class="title is-6">{{ data.pressure }} hPa</p>
      </div>

      <div class="has-text-centered">
        <p class="heading">Sunrise</p>
        <p class="title is-6">
          {{ new Date( data.sunrise * 1000).toLocaleTimeString() }}
        </p>
      </div>

      <div class="has-text-centered">
        <p class="heading">Sunset</p>
        <p class="title is-6">
          {{ new Date(data.sunset * 1000).toLocaleTimeString() }}
        </p>
      </div>

    </div>

  </div>
</template>
