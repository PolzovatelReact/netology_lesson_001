const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");
yargs(hideBin(process.argv))
  .command(
    "current",
    "Получить текущую дату",
    (yargs) => {
      yargs
        .option("year", {
          alias: "y",
          type: "number",
        })
        .option("month", {
          alias: "m",
          type: "number",
        })
        .option("date", {
          alias: "d",
          type: "number",
        });
    },
    (argv) => {
      const date = new Date();
      if (argv.year !== undefined) {
        console.log(date.getFullYear());
      } else if (argv.month) {
        console.log(date.getMonth() + 1);
      } else if (argv.date) {
        console.log(date.getDate());
      } else {
        console.log(date.toISOString());
      }
    },
  )
  .command(
    "add",
    "Добавить к текущей дате",
    (yargs) => {
      return yargs
        .option("year", {
          alias: "y",
          type: "number",
        })
        .option("month", {
          alias: "m",
          type: "number",
        })
        .option("date", {
          alias: "d",
          type: "number",
        });
    },
    (argv) => {
      const date = new Date();
      if (argv.year !== undefined) {
        date.setFullYear(date.getFullYear() + argv.year);
      } else if (argv.month !== undefined) {
        date.setMonth(date.getMonth() + argv.month);
      } else if (argv.date !== undefined) {
        date.setDate(date.getDate() + argv.date);
      }
      console.log(date.toISOString());
    },
  )
  .command(
    "sub",
    "Вычесть из текущей даты",
    (yargs) => {
      return yargs
        .option("year", {
          alias: "y",
          type: "number",
        })
        .option("month", {
          alias: "m",
          type: "number",
        })
        .option("date", {
          alias: "d",
          type: "number",
        });
    },
    (argv) => {
      const date = new Date();
      if (argv.year !== undefined) {
        date.setFullYear(date.getFullYear() - argv.year);
      } else if (argv.month !== undefined) {
        date.setMonth(date.getMonth() - argv.month);
      } else if (argv.date !== undefined) {
        date.setDate(date.getDate() - argv.date);
      }
      console.log(date.toISOString());
    },
  )
  .demandCommand(1, "Необходимо указать команду")
  .strict()
  .help()
  .parse();
