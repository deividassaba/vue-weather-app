<script setup lang="ts">
import { inject,onMounted,provide,reactive,ref } from 'vue';
import NavBar from './components/NavBar.vue';
import SearchBar from './components/SearchBar.vue';
import Weather from './components/Forecasts.vue'
import { getForecasts } from './components/forecast';
import { SearchData, WeatherDataType } from './types';


const totalPages = ref<number>(0); 
const filter = ref<SearchData | null>(null); 
const notif = ref<{msg: string,type: string} | null>(null);

function setNotification(value: string,type: string){
  notif.value={msg:value,type:type};
  setTimeout(()=>{
    notif.value=null;
  },5000);
}
provide("setNotification",setNotification)


const itemsPerPage = 10;
const page = ref<number>(1);

const WeatherList = reactive<Array<WeatherDataType>>([]);

async function loadData() {
  const SearchList = localStorage.getItem("SearchList")?JSON.parse(localStorage.getItem("SearchList")):[];
  const result = await getForecasts(SearchList, itemsPerPage, page.value,filter.value);

  WeatherList.length = 0;
  WeatherList.push(...result.list);
  totalPages.value = result.totalPages;
}

provide("loadData",loadData);
provide("List",WeatherList);
provide("page",page);
provide("totalPages",totalPages);
provide("itemsPerPage",itemsPerPage);

onMounted(() => {
  loadData();
});

// function searchSubmit(data : {selected : string ,city_name: string ,zip : string,lon: string,lat: string}){
//   let textVal;
//   switch( data.selected){
//       case "city_name":
//         textVal = data.city_name;
//         break;
//       case "zip":
//         textVal = data.zip;
//         break;
//       case "coordinates":
//         textVal = {lon : data.lon,lat : data.lat}
//         break;
//   }
//   filter.value= { search: data.selected, value: textVal};
//   loadData();
// }

function searchSubmit(data : {selected : string ,value: string}){
  filter.value= { search: data.selected, value: data.value};
  loadData();
}
</script>

<template>
  <NavBar/>
  <header>
    <!-- <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" /> -->

    <div class="wrapper">
      <!-- <HelloWorld msg="You did it!" /> -->
    </div>
  </header>

  <main>
    <div class="container ">
      <div v-if="notif" :class="'notification is-' + notif.type + ' p-2 mt-2'" >
        {{ notif.msg }}
      </div>
    </div>
    <div class="mt-5 pb-5">
      <div class="container is-max-tablet">
        <SearchBar @searchSubmit="searchSubmit"/>
        <!-- <div class="notification is-primary"></div> -->
      </div>
      <!-- <SearchBar :selected="selected" :city_name="city_name" :zip="zip" :lat="lat" :lon="lon" :submit="submit"/>  -->
      <Weather />
    </div>
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
