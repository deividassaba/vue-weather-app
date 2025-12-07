<script setup lang="ts">
import { ref,Ref,toRefs } from 'vue';
// const props = defineProps({
//     selected: String,
//     city_name: String,
//     zip: String,
//     lon: String,
//     lat: String,
//     submit: Function,  
// });


// const selected = props.selected
// const city_name = props.city_name
// const zip = props.zip
// const lon = props.lon
// const lat = props.lat
// const submit = props.submit

const emit = defineEmits(['searchSubmit'])

const city_name = ref<string>("");
const zip = ref<string>("");
const selected = ref<string>("city");//city_name
const lon = ref<string>();
const lat = ref<string>();
const errorMsg = ref<string>("");

const value = ref<string>("");

</script>

<template>
<div class="">
    <div class="columns " >
    <div class="column  is-one-quarter  ">
        <div class="select is-fullwidth">
        <select
        v-model="selected"
        class="select "
        >
        <!-- <option value="city_name">City name</option> -->
        <option value="city">City</option>
        <option value="country">Country code</option>
        <!-- <option value="humidity">Humidity</option>
        <option value="Wind">Wind</option>
        <option value="city_name"></option>
        <option value="city_name"></option> -->

        <!-- <option value="zip"> ZIP</option>
        <option value="coordinates"> Coordinates</option> -->
        </select>
        </div>
    </div>






    <div class="column is-two-quarters">
        <input
        v-model="value"       
        class="input is-normal"
        type="text"
        placeholder="search value..."
        
    />
        <!-- <input
        v-model="city_name"
        :class=" { 'is-hidden': !(selected=='city_name') }"
        class="input is-normal"
        type="text"
        placeholder="City name"
        
    /> -->
    <!-- <input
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
        </div>-->
    </div> 
    <div class="column  is-one-quarter ">
    <!-- <button @click="$emit('searchSubmit',{selected:selected,city_name:city_name,zip:zip,lon:lon,lat:lat})" class="button is-fullwidth">Submit</button> -->
        <button @click="$emit('searchSubmit',{selected:selected,value:value})" class="button is-fullwidth">Submit</button>
    </div>
    </div>
</div>
<div>
    {{ errorMsg }}
</div>
</template>