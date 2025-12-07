<script setup  lang="ts">
import { inject, Ref, ref, vModelSelect } from "vue";
import { SearchData, WeatherDataType } from "../types";
import { getForecast} from "./forecast";
const isOpen = ref<boolean>(false);

const city_name = ref<string>("");
const zip = ref<string>("");
const selected = ref<string>("city_name");
const lon = ref<string>();
const lat = ref<string>();
const errorMsg = ref<string>("");

const setNotification = inject('setNotification') as (value: string,type:string)=>void;
  function openModal() {
  isOpen.value = true;
}

function closeModal() {
  isOpen.value = false;
}
const loadData = inject<()=>void>("loadData")
async function submit() {    
    const selectedVal = selected.value;
    let textVal;
    switch(selectedVal){
      case "city_name":
        textVal = city_name.value;
        break;
      case "zip":
        textVal = zip.value;
        break;
      case "coordinates":
        textVal = {lon : lon.value,lat : lat.value}
        break;
    }

    const newItem= {search : selectedVal, value : textVal}
    try{
      await getForecast(newItem)
      const SearchList = localStorage.getItem("SearchList")?JSON.parse(localStorage.getItem("SearchList")):[];
      const newList = SearchList?[...SearchList, newItem ]:[newItem];
      localStorage.setItem("SearchList",JSON.stringify(newList));
      closeModal();
      loadData();
      setNotification("Forecast added","success");
    }
    catch (error){
      setNotification(error,"Wrong input data");
      errorMsg.value="Wrong input data";
    }

}

function clear() {
  try{
    if(localStorage.getItem("SearchList")) localStorage.removeItem("SearchList");
    if(localStorage.getItem("forecasts")) localStorage.removeItem("forecasts");
    loadData();
    setNotification("Data cleared successfully","success");
  }
  catch (error){
    setNotification(error,"danger");
  }
}

function refresh() {
  try{  
  if(localStorage.getItem("forecasts")) localStorage.removeItem("forecasts");
    loadData();
    setNotification("Data refreshed successfully","success");
  }
  catch (error){
    setNotification(error,"danger");
  }
}

</script>

<template>
    <button class="button" @click="clear">
    Clear
  </button>
  <button class="button" @click="refresh">
    Refresh
  </button>
  <button class="button js-modal-trigger" @click="openModal">
    Add Weather
  </button>

  <div class="modal" :class="{ 'is-active': isOpen }">
    <div class="modal-background" @click="closeModal"></div>

    <div class="modal-content">
      <div class="box" >
        <label class="label">Add Weather</label>

        
        <div class="">
          <div class="columns " >
            <div class="column  ">
            <div class="select is-fullwidth">
              <select
                v-model="selected"
                class="select "
              >
                <option value="city_name">City name</option>
                <option value="zip"> ZIP</option>
                <option value="coordinates"> Coordinates</option>
              </select>
              </div>
            </div>






          <div class="column is-two-thirds">
            <input
              v-model="city_name"
              :class=" { 'is-hidden': !(selected=='city_name') }"
              class="input is-normal"
              type="text"
              placeholder="City name"
              
            />
          <input
            v-model="zip"
            :class=" { 'is-hidden': !(selected=='zip') }"
            class="input is-normal"
            type="text"
            placeholder="ZIP"
          />

          <div class="fixed-grid has-2-cols" >
            <div class="grid ">
                    <div class="cell">

                    <input
                      v-model="lon"
                      :class=" { 'is-hidden': !(selected=='coordinates') }"
                      class="input is-normal"
                      type="text"
                      placeholder="Longititude"
                    />
                    </div>
                  <div class="cell">
                    <input
                      v-model="lat"
                      :class=" { 'is-hidden': !(selected=='coordinates') }"
                      class="input is-normal"
                      type="text"
                      placeholder="Lattitude"
                    />
                  </div>
                  </div >
                </div>
          </div>
                  
          </div>
        </div>
        <button @click="submit" class="button mt-2">Submit</button>
        <div v-if="errorMsg.length>0" class="notification is-danger p-2 mt-2">
            {{ errorMsg }}
        </div>
      </div>
    </div>
    <button class="modal-close is-large" aria-label="close" @click="closeModal"></button>
  </div>
</template>
