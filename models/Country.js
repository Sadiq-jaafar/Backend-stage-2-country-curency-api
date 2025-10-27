// // import mongoose from "mongoose";

// // const countrySchema = new mongoose.Schema({
// //   name: { type: String, required: true, unique: true },
// //   capital: { type: String },
// //   region: { type: String },
// //   population: { type: Number, required: true },
// //   currency_code: { type: String },
// //   exchange_rate: { type: Number },
// //   estimated_gdp: { type: Number },
// //   flag_url: { type: String },
// //   last_refreshed_at: { type: Date, default: Date.now },
// // });

// // export const Country = mongoose.model("Country", countrySchema);
// // export default Country;
// import mongoose from "mongoose";

// const countrySchema = new mongoose.Schema({
//   name: { type: String, required: true, unique: true },
//   capital: { type: String },
//   region: { type: String },
//   population: { type: Number },
//   currency_code: { type: String },
//   exchange_rate: { type: Number },
//   estimated_gdp: { type: Number },
//   flag_url: { type: String },
//   last_refreshed_at: { type: Date, default: Date.now },
// });

// // Optional: ensure fast lookups by name
// countrySchema.index({ name: 1 });

// const Country = mongoose.model("Country", countrySchema);
// export default Country;
import mongoose from "mongoose";

const countrySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  capital: { type: String, required: false },
  region: { type: String, required: false },
  population: { type: Number, required: true },
  currency_code: { type: String, required: true },
  exchange_rate: { type: Number, required: true },
  estimated_gdp: { type: Number, required: true },
  flag_url: { type: String, required: false },
  last_refreshed_at: { type: Date, default: Date.now },
});

countrySchema.index({ name: 1 });

const Country = mongoose.models.Country || mongoose.model("Country", countrySchema);
export default Country;
