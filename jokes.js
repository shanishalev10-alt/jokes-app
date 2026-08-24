const fs = require("fs");
const chalk = require("chalk");

const addJoke = (name, age, joke) => {
  const jokes = loadJokes();
  const duplicateJokes = jokes.filter((joke) => joke.name === name);

  if (duplicateJokes.length === 0) {
    jokes.push({
      name: name,
      age: age,
      joke: joke,
    });

    saveJokes(jokes);
    console.log(chalk.green(`The joke named '${name}' has been succesfully added.`));
  } else {
    console.log(chalk.red(`There is already a joke named '${name}'.`));
  }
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

  const duplicateJoke = jokes.find((joke) => joke.name === name);
  const jokesToKeep = jokes.filter((joke) => joke.name !== name);

  if (duplicateJoke) {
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
      console.log(joke.age)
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
    console.log(jokeToRead.joke);
  } else {
    console.log(chalk.red(`There is no joke named '${name}'.`));
  }
};

const editJoke = (name, newJoke) => {
  const jokes = loadJokes();
  const jokeToEdit = jokes.find((joke) => joke.name === name);

  if (jokeToEdit) {

    const jokesToSave = jokes.map((joke) => {
      if (joke.name === name) {
        joke.joke = newJoke;
      }
      return joke;
    });

    console.log(
      chalk.bgGreen.bold(
        `The joke with the name '${name}',\nhas been succesfuly changed to:\n'${newJoke}'`,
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
