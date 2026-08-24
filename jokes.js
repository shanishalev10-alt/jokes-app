const fs = require("fs");
const chalk = require("chalk");
const Chance = require("chance");
const { Joke } = require("bee-jokes");

const chance = new Chance();
const beeJoke = new Joke();

const addJoke = () => {
  const jokes = loadJokes();
  let name = chance.name();
  const age = chance.age();
  const joke = beeJoke.getRandomJoke().joke;
  const duplicateJokes = jokes.filter((joke) => joke.name === name);

  while (duplicateJokes.length > 0) {
    name = chance.name();
    duplicateJokes = jokes.filter((joke) => joke.name === name);
  }

  jokes.push({
    name: name,
    age: age,
    joke: joke,
  });

  saveJokes(jokes);
  console.log(
    chalk.green(`A joke named '${name}' has been succesfully added.`),
  );
};

const saveJokes = (jokes) => {
  const dataJson = JSON.stringify(jokes);
  fs.writeFileSync("jokes.json", dataJson);
};

const loadJokes = () => {
  try {
    const dataBuffer = fs.readFileSync("jokes.json");
    const dataJson = dataBuffer.toString();
    const jokes = JSON.parse(dataJson);
    return jokes;
  } catch (e) {
    return [];
  }
};

const removeJoke = (name) => {
  const jokes = loadJokes();

  const jokeToRemove = jokes.find((joke) => joke.name === name);
  const jokesToKeep = jokes.filter((joke) => joke.name !== name);

  if (jokeToRemove) {
    console.log(chalk.green(`Seccesfully Removed joke named '${name}'.`));
    saveJokes(jokesToKeep);
  } else {
    console.log(chalk.red(`There is no joke named '${name}'.`));
  }
};

const listJokes = () => {
  const jokes = loadJokes();

  if (jokes.length > 0) {
    console.log(chalk.blue("Jokes:"));
    jokes.forEach((joke) => {
      console.log(chalk.bold.underline(joke.name));
      console.log(joke.age);
      console.log(joke.joke);
    });
  } else {
    console.log(chalk.red("No no Jokes yet!"));
  }
};

const readJoke = (name) => {
  const jokes = loadJokes();

  const jokeToRead = jokes.find((joke) => joke.name === name);

  if (jokeToRead) {
    console.log(chalk.bold.underline(jokeToRead.name));
    console.log(jokeToRead.age)
    console.log(jokeToRead.joke);
  } else {
    console.log(chalk.red(`There is no joke named '${name}'.`));
  }
};

const editJoke = (name) => {
  const jokes = loadJokes();
  let jokeToEdit = jokes.find((joke) => joke.name === name);

  if (jokeToEdit) {
    let newDadJoke;

    const jokesToSave = jokes.map((joke) => {
      if (joke.name === name) {
        newDadJoke = beeJoke.getJoke({ category: "dadjokes", lang: "en" }).joke;
        joke.joke = newDadJoke;
      }
      return joke;
    });

    console.log(
      chalk.bgGreen.bold(
        `The joke with the name '${name}',\nhas been succesfuly changed to:\n'${newDadJoke}'`,
      ),
    );

    saveJokes(jokesToSave);
  } else {
    console.log(chalk.bgRed.bold(`There is no joke named '${name}'.`));
  }
};

module.exports = {
  addJoke: addJoke,
  removeJoke: removeJoke,
  listJokes: listJokes,
  readJoke: readJoke,
  editJoke: editJoke,
};
