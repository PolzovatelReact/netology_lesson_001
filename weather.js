const https = require("node:https");
const { API_TOKEN, API_URL } = require("./config");

const city = process.argv.slice(2).join(" ");

if (!API_TOKEN) {
  console.log("Ошибка: не задан API-ключ");
  process.exit(1);
}

if (!city) {
  console.log("Ошибка: укажите название города");
  process.exit(1);
}

const url = `${API_URL}/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_TOKEN}&units=metric&lang=ru`;
https
  .get(url, (res) => {
    res.setEncoding("utf8");

    let data = "";

    res.on("data", (chunk) => {
      data += chunk;
    });

    res.on("end", () => {
      try {
        const json = JSON.parse(data);

        if (Number(json.cod) !== 200) {
          return console.log(json.message);
        }

        console.log(`${json.name}: ${json.main.temp}°C`);
      } catch (error) {
        console.log(error.message);
      }
    });

    res.on("error", (error) => console.log(error.message));
  })
  .on("error", (error) => console.log(error.message));
