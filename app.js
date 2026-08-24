const yargs = require("yargs");
const jokesFunctions = require("./jokes.js");
const { type } = require("node:os");

yargs.version("1.1.0");

yargs.command({
  command: "add",
  describe: "Add a new joke",
  builder: {
    name: {
      describe: "Joke writer name",
      demandOption: true,
      type: "string",
    },
    age: {
      describe: "Joke writer age",
      demandOption: true,
      type: "number",
    },
    joke: {
      describe: "Joke body",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    jokesFunctions.addJoke(argv.name, argv.age, argv.joke);
  },
});

yargs.command({
  command: "remove",
  describe: "Remove a joke by name",
  builder: {
    name: {
      describe: "Joke writer name",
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
  builder: {
    name: {
      describe: "Joke writer name",
      demandOption: true,
      type: "string",
    },
  },
  describe: "Read a joke by its name.",
  handler(argv) {
    jokesFunctions.readJoke(argv.name);
  },
});

yargs.command({
  command: "edit",
  builder: {
    name: {
      describe: "Joke writer name",
      demandOption: true,
      type: "string",
    },
    joke: {
      describe: "New joke body",
      demandOption: true,
      type: "string",
    },
  },
  describe: "Edit a joke",
  handler(argv) {
    jokesFunctions.editJoke(argv.name, argv.joke);
  },
});

yargs.parse();
