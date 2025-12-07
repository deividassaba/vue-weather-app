import axios from "axios";
import { SearchData, WeatherDataType } from "../types";

const API_KEY="23100bd582ec1d90fd814973d3a4103a";
const API_URL="https://api.openweathermap.org/data/2.5/weather";
export async function getForecasts(searchList : Array<SearchData>,itemsPerPage : number,page : number,filter? : SearchData | null){
    let totalList : Array<WeatherDataType> = []; 
    let totalPages=0;
    const useAPI = true;
    let displayedList =[];
    if(useAPI){
        const stor= localStorage.getItem("forecasts"); 
        // console.log("localStor : stor",stor)
        if(stor) totalList = JSON.parse(stor);
        const unknownList = searchList.slice(totalList.length,searchList.length);
        // console.log("unknouwnList:", unknownList);    
        const respList = await updateForecasts(unknownList);
        totalList.push(...respList);
    }
    else{
        totalList = [
            {"country":"LT","city":"Vilnius","temperature":276.52,"humidity":96,"wind_speed":3.09,"pressure":1021,"sunrise":1764829372,"sunset":1764856540,"weather":"Drizzle","weatherIcon":"10n"},
            {"country":"LT","city":"Kaunas","temperature":275.25,"humidity":100,"wind_speed":1.54,"pressure":1020,"sunrise":1764829776,"sunset":1764856799,"weather":"Clouds","weatherIcon":"10n"}
        ];
    }
    const filteredList : Array<WeatherDataType> = [];
    if(filter && filter.value!=""){
        if(filter.search == "city_name") filter.search="city";
        totalList.forEach(element => {
        if(element[filter.search] == filter.value){
            filteredList.push(element);
        }
        
    });
    }
    else{
        filteredList.push(...totalList);
    }
    for(let i = (page-1)*itemsPerPage; i < page*itemsPerPage; i++){
            if(i >= filteredList.length) break;
            displayedList.push(filteredList[i]);
    }

    localStorage.setItem("forecasts",JSON.stringify([...totalList])); 
    totalPages = Math.ceil(filteredList.length/itemsPerPage);

    return {list:displayedList,totalPages:totalPages};
}
export async function getForecast(search: SearchData): Promise<WeatherDataType | null> {
    let requestUrl: string;

    if (search.search === "zip") requestUrl = `${API_URL}?zip=${search.value}&appid=${API_KEY}`;
    if (search.search === "city_name") requestUrl = `${API_URL}?q=${search.value}&appid=${API_KEY}`;
    if (search.search === "coordinates" && typeof search.value !== "string") requestUrl = `${API_URL}?lat=${search.value.lat}&lon=${search.value.lon}&appid=${API_KEY}`;

    try {
        const response = await axios(requestUrl);

        const weatherData: WeatherDataType = {
            country: response.data.sys.country,
            city: response.data.name,
            temperature: response.data.main.temp,
            humidity: response.data.main.humidity,
            wind_speed: response.data.wind.speed,
            pressure: response.data.main.pressure,
            sunrise: response.data.sys.sunrise,
            sunset: response.data.sys.sunset,
            weather: response.data.weather[0].main,
            weatherIcon: response.data.weather[0].icon,
        };

        return weatherData;

    } catch (err) {
        //console.error(err);
        throw new Error(err);
    }
}
export async function updateForecasts(searchList: Array<SearchData>) {
    const totalList = await Promise.all(
        searchList.map(async (element) => {
            return await getForecast(element);
        })
    );
    localStorage.setItem("forecasts", JSON.stringify(totalList));    
    return totalList;
}
