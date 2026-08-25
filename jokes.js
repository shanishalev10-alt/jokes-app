const fs = require("fs");
const chalk = require("chalk");
const Chance = require("chance");
const { Joke } = require("bee-jokes");

const chance = new Chance();
const beeJoke = new Joke();
const fileName = "jokes.json";

const addJoke = () => {
  const jokes = loadJokes();
  let name;
  const age = chance.age();
  const joke = beeJoke.getRandomJoke().joke;
  let duplicateJoke = jokes.find((joke) => joke.name === name);

  do {
    name = chance.name();
    duplicateJoke = jokes.find((joke) => joke.name === name);
  } while (duplicateJoke);

  jokes.push({ name, age, joke });

  saveJokes(jokes);
  console.log(
    chalk.green(`A joke named '${name}' has been succesfully added.`),
  );
};

const saveJokes = (jokes) => {
  const dataJson = JSON.stringify(jokes);
  fs.writeFileSync(fileName, dataJson);
};

const loadJokes = () => {
  try {
    const dataBuffer = fs.readFileSync(fileName);
    const dataJson = dataBuffer.toString();
    const jokes = JSON.parse(dataJson);
    return jokes;
  } catch (e) {
    return [];
  }
};

const removeJoke = (name) => {
  const jokes = loadJokes();

  const jokesToKeep = jokes.filter(
    (joke) => joke.name.toLowerCase() !== name.toLowerCase(),
  );

  if (jokesToKeep.length === jokes.length) {
    return console.log(chalk.red(`There is no joke named '${name}'.`));
  }

  console.log(chalk.green(`Seccesfully Removed joke named '${name}'.`));
  saveJokes(jokesToKeep);
};

const listJokes = () => {
  const jokes = loadJokes();

  if (jokes.length === 0) {
    return console.log(chalk.red("No no Jokes yet!"));
  }

  console.log(chalk.blue("Jokes:"));
  jokes.forEach((joke) => {
    console.log(chalk.bold.underline(joke.name));
    console.log(`Age: ${joke.age}`);
    console.log(`Joke: ${joke.joke}`);
  });
};

const readJoke = (name) => {
  const jokes = loadJokes();

  const jokeToRead = jokes.find(
    (joke) => joke.name.toLowerCase() === name.toLowerCase(),
  );

  if (!jokeToRead) {
    return console.log(chalk.red(`There is no joke named '${name}'.`));
  }

  console.log(chalk.bold.underline(jokeToRead.name));
  console.log(chalk.bold(`Age: `), `${jokeToRead.age}`);
  console.log(chalk.bold(`Joke: `), `${jokeToRead.joke}`);
};

const editJoke = (name) => {
  const jokes = loadJokes();
  let jokeToEdit = jokes.find(
    (joke) => joke.name.toLowerCase() === name.toLowerCase(),
  );

  if (!jokeToEdit) {
    return console.log(chalk.bgRed.bold(`There is no joke named '${name}'.`));
  }

  const newDadJoke = beeJoke.getJoke({
    category: "dadjokes",
    lang: "en",
  }).joke;
  jokeToEdit.joke = newDadJoke;

  console.log(
    chalk.bgGreen.bold(
      `The joke with the name '${name}',\nhas been succesfuly changed to:\n'${newDadJoke}'`,
    ),
  );

  saveJokes(jokes);
};

module.exports = {
  addJoke: addJoke,
  removeJoke: removeJoke,
  listJokes: listJokes,
  readJoke: readJoke,
  editJoke: editJoke,
};
