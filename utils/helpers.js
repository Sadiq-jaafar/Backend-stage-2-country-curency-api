// // utils/helpers.js
// import crypto from "crypto";

// /**
//  * Generate a random integer between min and max (inclusive)
//  */
// export const getRandomInt = (min = 1000, max = 2000) => {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// };

// /**
//  * Estimate GDP using: population × random(1000–2000) ÷ exchange_rate
//  * If exchange_rate is invalid or zero, returns 0
//  */
// export const calculateEstimatedGDP = (population, exchangeRate) => {
//   if (!population || population <= 0 || !exchangeRate || exchangeRate <= 0) {
//     return 0;
//   }

//   const randomMultiplier = getRandomInt(1000, 2000);
//   const estimatedGDP = (population * randomMultiplier) / exchangeRate;

//   // Round to 2 decimal places
//   return Number(estimatedGDP.toFixed(2));
// };

// /**
//  * Normalize and compare country names (case-insensitive)
//  */
// export const isSameCountry = (a, b) => {
//   return a?.trim().toLowerCase() === b?.trim().toLowerCase();
// };

// /**
//  * Safely parse number values, returns null if invalid
//  */
// export const toNumber = (value) => {
//   const num = parseFloat(value);
//   return isNaN(num) ? null : num;
// };

// /**
//  * Get current UTC timestamp in ISO 8601 format
//  */
// export const getCurrentTimestamp = () => {
//   return new Date().toISOString();
// };

// /**
//  * Generate a SHA-256 hash (used for unique identification if needed)
//  */
// export const generateHash = (input) => {
//   return crypto.createHash("sha256").update(input).digest("hex");
// };

// /**
//  * Create standardized JSON error responses
//  */
// export const createErrorResponse = (status, message, details = null) => {
//   const errorBody = { error: message };
//   if (details) errorBody.details = details;
//   return { status, body: errorBody };
// };

// /**
//  * Safely extract first currency code from currencies array
//  */
// export const extractCurrencyCode = (currencies) => {
//   if (!Array.isArray(currencies) || currencies.length === 0) {
//     return null;
//   }

//   const firstCurrency = currencies[0];
//   return firstCurrency?.code || null;
// };

// /**
//  * Validate required fields for country data
//  */
// export const validateCountryData = (country) => {
//   const errors = {};

//   if (!country.name) errors.name = "is required";
//   if (!country.population) errors.population = "is required";
//   if (!country.currency_code) errors.currency_code = "is required";

//   return Object.keys(errors).length > 0 ? errors : null;
// };
export const getRandomMultiplier = () => Math.floor(Math.random() * (2000 - 1000 + 1)) + 1000;

export const generateGDP = (population, multiplier, exchangeRate) => {
  if (!population || !exchangeRate) return 0;
  return (population * multiplier) / exchangeRate;
};
