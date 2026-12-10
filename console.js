const readline = require("node:readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const secretNumber = Math.floor(Math.random() * 101);
console.log("Загадано число в диапазоне от 0 до 100");
function guessNumber() {
  rl.question("Введите число от 0 до 100:", (answer) => {
    const number = Number(answer);

    if (
      answer.trim() === "" ||
      !Number.isInteger(number) ||
      number < 0 ||
      number > 100
    ) {
      console.log("Пожалуйста, введите корректное число от 0 до 100.");
      guessNumber();
    } else if (number === secretNumber) {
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
