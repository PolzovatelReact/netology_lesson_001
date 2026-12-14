const readline = require("node:readline/promises");
const path = require("path");
const fs = require("node:fs/promises");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function game() {
  try {
    const fileName = process.argv[2];

    if (!fileName) {
      console.log("Укажите название лог-файла");
      return;
    }
    const gamesDir = path.join(__dirname, "games");
    const gameFile = path.join(gamesDir, fileName);

    const created = await fs.mkdir(gamesDir, { recursive: true });
    if (created) {
      console.log("Папка создана");
    }
    console.log("Игра начата");

    const randomNumber = Math.floor(Math.random() * 2) + 1;
    const answer = Number(await rl.question("Введите число 1 или 2: "));
    if (answer !== 1 && answer !== 2) {
      console.log("Ошибка! Загадайте число 1 или 2");
      rl.close();
      return;
    }

    console.log("Вы ввели:", answer);

    let result;

    if (answer === randomNumber) {
      result = "Вы выиграли";
    } else {
      result = "Вы проиграли";
    }
    const contentInput = `Игрок: ${answer}, Компьютер: ${randomNumber}, Результат: ${result}\n`;
    await fs.appendFile(gameFile, contentInput);
    const readContent = await fs.readFile(gameFile, "utf-8");
    console.log(readContent);
  } catch (error) {
    console.error("Ошибка:", error.message);
  } finally {
    rl.close();
  }
}
game();
