// export const validateQuery = (req, res, next) => {
//   try {
//     const { region, currency, sort } = req.query;

//     // allowed sort options
//     const validSortOptions = ['gdp_asc', 'gdp_desc'];

//     // ✅ Only validate if the parameter exists
//     if (region && typeof region !== 'string') {
//       return res.status(400).json({
//         error: "Invalid query parameter",
//         details: "region must be a string"
//       });
//     }

//     if (currency && typeof currency !== 'string') {
//       return res.status(400).json({
//         error: "Invalid query parameter",
//         details: "currency must be a string"
//       });
//     }

//     if (sort && !validSortOptions.includes(sort.toLowerCase())) {
//       return res.status(400).json({
//         error: "Invalid query parameter",
//         details: `sort must be one of: ${validSortOptions.join(', ')}`
//       });
//     }

//     // ✅ if no error, continue
//     next();
//   } catch (err) {
//     console.error("Error in validateQuery:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// controllers/countriesController.js
import knex from "knex";
import dbConfig from "../db/Knexfile.js";

const db = knex(dbConfig);

export const getAllCountries = async (req, res, next) => {
  try {
    const { region, currency, sort } = req.query;

    let query = db("countries");

    // optional filters
    if (region) query = query.where("region", region);
    if (currency) query = query.where("currency_code", currency);

    // optional sorting
    if (sort === "gdp_asc") query = query.orderBy("estimated_gdp", "asc");
    else if (sort === "gdp_desc") query = query.orderBy("estimated_gdp", "desc");

    const countries = await query.select();

    if (!countries.length) {
      return res.status(404).json({ error: "No countries found" });
    }

    res.status(200).json(countries);
  } catch (err) {
    console.error("Error fetching countries:", err);
    next(err); // passes to errorHandler middleware
  }
};
