const yargs = require("yargs");
const jokesFunctions = require("./jokes.js");

yargs.version("1.1.0");

yargs.command({
  command: "add",
  describe: "Add a new joke",
  handler() {
    jokesFunctions.addJoke();
  },
});

yargs.command({
  command: "remove",
  describe: "Remove a joke by name",
  builder: {
    name: {
      describe: "Joke name",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    jokesFunctions.removeJoke(argv.name);
  },
});

yargs.command({
  command: "list",
  describe: "Listing jokes",
  handler() {
    jokesFunctions.listJokes();
  },
});

yargs.command({
  command: "read",
  describe: "Read a joke by its name.",
  builder: {
    name: {
      describe: "Joke name",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    jokesFunctions.readJoke(argv.name);
  },
});

yargs.command({
  command: "dadit",
  describe: "Edit an existing joke by name, and switch it to a dad joke.",
  builder: {
    name: {
      describe: "Joke name",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    jokesFunctions.editJoke(argv.name);
  },
});

yargs.parse();
