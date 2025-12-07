<script setup lang="ts">
import ForecastSingle from './ForecastSingle.vue';
import {WeatherDataType} from '../types';
import { inject, Reactive, Ref  } from 'vue';
const WeatherList = inject("List") as Reactive<Array<WeatherDataType>>;
const SearchList = localStorage.getItem("SearchList")?JSON.parse(localStorage.getItem("SearchList")):[];
const itemsPerPage = inject("itemsPerPage") as Reactive<number>;
const page = inject("page") as Ref<number>;
const loadData = inject<()=>void>("loadData")


const totalPages = inject("totalPages") as Ref<number>;

async function prevPage(){
    if(page.value >0) page.value--;
    loadData();
}
async function nextPage(){
    if(page.value < totalPages.value) page.value++;
    loadData();
}
</script>

<template :key = "[WeatherList, page]">
    <div v-for="item in WeatherList">
    <div>
    <ForecastSingle :data="item"/>
    </div>
    </div>
    
    <div class="pagination">
    <button class="button" @click="prevPage" :disabled="page === 1">Prev</button>
    <span>Page {{ page }} of {{ totalPages }}</span>
    <button class="button" @click="nextPage" :disabled="page === totalPages">Next</button>
  </div>
</template>