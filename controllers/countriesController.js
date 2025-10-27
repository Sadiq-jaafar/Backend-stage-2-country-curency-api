// import Country from "../models/Country.js";
// import { fetchCountries, fetchExchangeRates } from "../services/externalFetch.js";
// import { generateGDP, getRandomMultiplier } from "../utils/helpers.js";
// import generateSummaryImage from "../services/imageGenerator.js";

//  export const refreshCountries = async (req, res, next) => {
//   try {
//     console.log("🔄 Refreshing country data...");

//     const countriesData = await fetchCountries();
//     const exchangeData = await fetchExchangeRates();

//     if (!countriesData.length || !exchangeData) {
//       return res.status(503).json({
//         error: "External data source unavailable",
//         details: "Could not fetch data from external APIs"
//       });
//     }

//     console.log("Fetched countries data:", countriesData.length, "records");

//     const exchangeRates = exchangeData?.rates || {};
//     const refreshedAt = new Date();

//     for (const country of countriesData) {
//       const currencyCode = country.currencies?.[0]?.code || null;
//       const exchangeRate = exchangeRates[currencyCode] || null;

//       let estimatedGDP = 0;
//       if (currencyCode && exchangeRate) {
//         const multiplier = getRandomMultiplier();
//         estimatedGDP = generateGDP(country.population, multiplier, exchangeRate);
//       }

//       const data = {
//         name: country.name,
//         capital: country.capital || null,
//         region: country.region || null,
//         population: country.population || 0,
//         currency_code: currencyCode,
//         exchange_rate: exchangeRate,
//         estimated_gdp: estimatedGDP,
//         flag_url: country.flag || null,
//         last_refreshed_at: refreshedAt
//       };

//       await Country.findOneAndUpdate(
//         { name: country.name },
//         data,
//         { upsert: true, new: true }
//       );
//     }

//     await generateSummaryImage();

//     return res.status(200).json({
//       message: "✅ Countries refreshed successfully",
//       total: await Country.countDocuments(),
//       last_refreshed_at: refreshedAt
//     });
//   } catch (error) {
//     console.error("❌ Error in refreshCountries:", error.message);
//     next(error);
//   }
// };

// export default refreshCountries;

// export const getAllCountries = async (req, res, next) => {
//   try {
//     const { region, currency, sort } = req.query;
//     let query = {};

//     if (region) query.region = region;
//     if (currency) query.currency_code = currency;

//     let countries = Country.find(query);

//     if (sort === "gdp_desc") countries = countries.sort({ estimated_gdp: -1 });
//     else if (sort === "gdp_asc") countries = countries.sort({ estimated_gdp: 1 });

//     const results = await countries.exec();

//     return res.status(200).json(results);
//   } catch (error) {
//     next(error);
//   }
// };

// export const getCountryByName = async (req, res, next) => {
//   try {
//     const { name } = req.params;
//     const country = await Country.findOne({ name: new RegExp(`^${name}$`, "i") });
//     if (!country) return res.status(404).json({ error: "Country not found" });
//     return res.status(200).json(country);
//   } catch (error) {
//     next(error);
//   }
// };

// export const deleteCountry = async (req, res, next) => {
//   try {
//     const { name } = req.params;
//     const country = await Country.findOneAndDelete({ name: new RegExp(`^${name}$`, "i") });
//     if (!country) return res.status(404).json({ error: "Country not found" });
//     return res.status(200).json({ message: `${name} deleted successfully` });
//   } catch (error) {
//     next(error);
//   }
// };

// export const getStatus = async (req, res, next) => {
//   try {
//     const total = await Country.countDocuments();
//     const last = await Country.findOne().sort({ last_refreshed_at: -1 }).select("last_refreshed_at");
//     return res.status(200).json({
//       total_countries: total,
//       last_refreshed_at: last?.last_refreshed_at || null
//     });
//   } catch (error) {
//     next(error);
//   }
// };
import fs from "fs";
import path from "path";
import Country from "../models/Country.js";
import { fetchCountries, fetchExchangeRates } from "../services/externalFetch.js";
import { generateGDP, getRandomMultiplier } from "../utils/helpers.js";
import generateSummaryImage from "../services/imageGenerator.js";

const __dirname = path.resolve();

// =============== POST /countries/refresh ===================
export const refreshCountries = async (req, res, next) => {
  try {
    console.log("🔄 Refreshing country data...");

    const countriesData = await fetchCountries();
    const exchangeData = await fetchExchangeRates();

    if (!Array.isArray(countriesData) || !countriesData.length || !exchangeData) {
      return res.status(503).json({
        error: "External data source unavailable",
        details: "Could not fetch data from external APIs"
      });
    }
    
    console.log(`Fetched ${countriesData.length} countries and exchange rate data`);

    const exchangeRates = exchangeData?.rates || {};
    const refreshedAt = new Date();

    for (const country of countriesData) {
      // Handle currency code (use first currency if multiple exist)
      const currencyCode = country.currencies && country.currencies.length > 0 
        ? country.currencies[0].code 
        : null;
      
      // Get exchange rate if currency exists and is in rates
      const exchangeRate = currencyCode ? (exchangeRates[currencyCode] || null) : null;

      // Calculate GDP only if we have all required data
      let estimatedGDP = 0;
      if (currencyCode && exchangeRate && country.population) {
        const multiplier = getRandomMultiplier(); // Random between 1000-2000
        estimatedGDP = generateGDP(country.population, multiplier, exchangeRate);
      }

      const data = {
        name: country.name,
        capital: country.capital || null,
        region: country.region || null,
        population: country.population || 0,
        currency_code: currencyCode,
        exchange_rate: exchangeRate,
        estimated_gdp: estimatedGDP,
        flag_url: country.flag || null,
        last_refreshed_at: refreshedAt
      };

      // Upsert (update if exists, insert if new)
      await Country.findOneAndUpdate(
        { name: country.name },
        data,
        { upsert: true, new: true }
      );
    }


    

  // Generate image summary using final stored data
  // Fetch the latest countries from DB so the image reflects upserted/augmented records
    // Generate image summary using final stored data
    const allCountries = await Country.find().lean();
    try {
      await generateSummaryImage(allCountries, refreshedAt);
    } catch (error) {
      console.error("Warning: Failed to generate summary image:", error);
      // Don't fail the whole refresh if image generation fails
    }

    return res.status(200).json({
      message: "✅ Countries refreshed successfully",
      total: await Country.countDocuments(),
      last_refreshed_at: refreshedAt
    });
  } catch (error) {
    console.error("❌ Error in refreshCountries:", error);
    console.log(error)
    next(error);
  }
};

// =============== GET /countries ===================
export const getAllCountries = async (req, res, next) => {
  try {
    const { region, currency, sort } = req.query;
    let query = {};

    if (region) query.region = region;
    if (currency) query.currency_code = currency;

    let countries = Country.find(query);

    if (sort === "gdp_desc") countries = countries.sort({ estimated_gdp: -1 });
    else if (sort === "gdp_asc") countries = countries.sort({ estimated_gdp: 1 });

    const results = await countries.exec();

    return res.status(200).json(results);
  } catch (error) {
    next(error);
  }
};

// =============== GET /countries/:name ===================
export const getCountryByName = async (req, res, next) => {
  try {
    const { name } = req.params;
    const country = await Country.findOne({ name: new RegExp(`^${name}$`, "i") });
    if (!country) return res.status(404).json({ error: "Country not found" });
    return res.status(200).json(country);
  } catch (error) {
    next(error);
  }
};

// =============== DELETE /countries/:name ===================
export const deleteCountry = async (req, res, next) => {
  try {
    const { name } = req.params;
    const country = await Country.findOneAndDelete({ name: new RegExp(`^${name}$`, "i") });
    if (!country) return res.status(404).json({ error: "Country not found" });
    return res.status(200).json({ message: `${name} deleted successfully` });
  } catch (error) {
    next(error);
  }
};

// =============== GET /status ===================
export const getStatus = async (req, res, next) => {
  try {
    const total = await Country.countDocuments();
    const last = await Country.findOne().sort({ last_refreshed_at: -1 }).select("last_refreshed_at");
    return res.status(200).json({
      total_countries: total,
      last_refreshed_at: last?.last_refreshed_at || null
    });
  } catch (error) {
    next(error);
  }
};

// =============== GET /countries/image ===================
export const getSummaryImage = async (req, res, next) => {
  try {
    const imagePath = path.join(__dirname, "cache", "summary.png");

    if (!fs.existsSync(imagePath)) {
      return res.status(404).json({ error: "Summary image not found" });
    }

    res.setHeader("Content-Type", "image/png");
    return fs.createReadStream(imagePath).pipe(res);
  } catch (error) {
    console.error("❌ Error serving summary image:", error);
    next(error);
  }
};
