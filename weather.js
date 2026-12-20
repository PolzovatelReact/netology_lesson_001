const http = require("node:http");

const myAPIkey = process.env.myAPIKey;
const city = process.argv.slice(2).join(" ");
const url = `http://api.weatherstack.com/current?access_key=${myAPIkey}&query=${encodeURIComponent(city)}`;

http.get(url, (res) => {
  let data = "";

  res.on("data", (chunk) => (data += chunk));

  res.on("end", () => {
    const json = JSON.parse(data);

    if (json.error) {
      return console.log(json.error.info);
    }

    console.log(`${json.location.name}: ${json.current.temperature}°C`);
  });
});
