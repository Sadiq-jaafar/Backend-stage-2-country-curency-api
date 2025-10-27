// import axios from "axios";

// export const fetchCountries = async () => {
//     console.log("Fetching countries data from external API...");
//   const url = "https://restcountries.com/v2/all?fields=name,capital,region,population,flag,currencies";
//   const response = await axios.get(url);
//   console.log(response.data);
//   return response.data;
// };

// export const fetchExchangeRates = async () => {
//   const url = "https://open.er-api.com/v6/latest/USD";
//   const response = await axios.get(url);
//   return response.data;
// };
import axios from "axios";

export const fetchCountries = async () => {
  const url = "https://restcountries.com/v2/all?fields=name,capital,region,population,flag,currencies";
  try {
    const response = await axios.get(url, { timeout: 10000 });
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching countries:", error.message);
    return []; // ✅ Always return an array
  }
};

export const fetchExchangeRates = async () => {
  const url = "https://open.er-api.com/v6/latest/USD";
  try {
    const response = await axios.get(url, { timeout: 10000 });
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching exchange rates:", error.message);
    return null; // ✅ Return null instead of undefined
  }
};
