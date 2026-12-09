const readline = require("node:readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const secretNumber = Math.floor(Math.random() * 100) + 1;

function guessNumber() {
  rl.question("Введите число от 1 до 100:", (answer) => {
    const number = Number(answer);
    if (number === secretNumber) {
      console.log("Вы угадали число!");
      rl.close();
    } else if (number > secretNumber) {
      console.log("Загаданнное число меньше.");
      guessNumber();
    } else {
      console.log("Загаданнное число больше.");
      guessNumber();
    }
  });
}
guessNumber();
