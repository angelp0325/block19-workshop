let bank = [];
let odds = [];
let evens = [];

const app = document.querySelector("#app");

function getRandomNumber(min = 1, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function render() {
  app.innerHTML = "";

  const heading = document.createElement("h1");
  heading.textContent = "Odds and Events";
  app.appendChild(heading);

  app.appendChild(NumberForm());

  app.appendChild(NumberSection("Bank", bank));
  app.appendChild(NumberSection("Odds", odds));
  app.appendChild(NumberSection("Evens", evens));
}

function NumberForm() {
  const container = document.createElement("div");

  const label = document.createElement("label");
  label.textContent = "Add a number to the bank ";

  const input = document.createElement("input");
  input.type = "number";
  input.placeholder = "Enter a number";

  const addButton = document.createElement("button");
  addButton.textContent = "Add number";
  addButton.addEventListener("click", () => {
    const num = Number(input.value);
    if (!isNaN(num)) {
      bank.push(num);
      input.value = "";
      render();
    }
  });

  const sortOneButton = document.createElement("button");
  sortOneButton.textContent = "Sort 1";
  sortOneButton.addEventListener("click", () => {
    if (bank.length > 0) {
      const num = bank.shift();
      if (num % 2 === 0) {
        evens.push(num);
      } else {
        odds.push(num);
      }
      render();
    }
  });

  const sortAllButton = document.createElement("button");
  sortAllButton.textContent = "Sort All";
  sortAllButton.addEventListener("click", () => {
    while (bank.length > 0) {
      const num = bank.shift();
      if (num % 2 === 0) {
        evens.push(num);
      } else {
        odds.push(num);
      }
    }
    render();
  });

  const randomButton = document.createElement("button");
  randomButton.textContent = "Add Random Number";
  randomButton.addEventListener("click", () => {
    const num = getRandomNumber();
    bank.push(num);
    render();
  });

  container.append(
    label,
    input,
    addButton,
    sortOneButton,
    sortAllButton,
    randomButton
  );

  return container;
}

function NumberSection(title, numbers) {
  const section = document.createElement("section");

  const heading = document.createElement("h2");
  heading.textContent = title;

  const output = document.createElement("output");
  output.textContent = numbers.join(" ");
  output.style.display = "block";
  output.style.margin = "0.5em 0";
  output.style.border = "1px solid black";
  output.style.padding = "0.5em";
  output.style.borderRadius = "0.5em";

  section.append(heading, output);
  return section;
}

render();
