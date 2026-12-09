const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");
const date = new Date();

const argv = yargs(hideBin(process.argv))
  .alias("y", "year")
  .alias("m", "month")
  .alias("d", "date").argv;

const command = argv._[0];
if (command === "current") {
  if (argv.year) {
    console.log(date.getFullYear());
  } else if (argv.month) {
    console.log(date.getMonth() + 1);
  } else if (argv.date) {
    console.log(date.getDate());
  } else {
    console.log(date.toISOString());
  }
} else if (command === "add") {
  if (argv.year) {
    date.setFullYear(date.getFullYear() + argv.year);
  } else if (argv.month) {
    date.setMonth(date.getMonth() + argv.month);
  } else if (argv.date) {
    date.setDate(date.getDate() + argv.date);
  }
  console.log(date.toISOString());
} else if (command === "sub") {
  if (argv.year) {
    date.setFullYear(date.getFullYear() - argv.year);
  } else if (argv.month) {
    date.setMonth(date.getMonth() - argv.month);
  } else if (argv.date) {
    date.setDate(date.getDate() - argv.date);
  }
  console.log(date.toISOString());
} else {
  console.log("Неизвестная команда");
}
