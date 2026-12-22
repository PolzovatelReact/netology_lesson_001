require("dotenv").config();
module.exports = {
  API_TOKEN: process.env.myAPIKey || "",
  API_URL: process.env.API_URL || "https://api.openweathermap.org",
};
