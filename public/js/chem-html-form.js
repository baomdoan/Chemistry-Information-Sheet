const form = document.getElementById("element-form");
const elementInput = document.getElementById("element-input");
const elementInputError = document.getElementById("element-input-error");
const elementDisplay = document.getElementById("element-display");
import { getData } from "./element-data.js";
import { liveFilterElement } from "./js-html-functions.js";
import { renderData, renderNoResult, clearResult } from "./html-dom.js";

let elementsArray = [];

form.noValidate = true;
async function startApp() {
  //elements = await getData();
  const data = await getData();
  if (!data) return;

  elementsArray = [...data.elementByNumber.values()];
}

function liveFilter() {
  const query = elementInput.value;

  const matches = liveFilterElement(query, elementsArray);

  if (!query.trim()) {
    clearResult();
    return;
  }

  if (matches.length === 0) {
    renderNoResult();
    return;
  }

  renderData(matches[0]);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  liveFilter();
  // let isValid = true;
  //
  // //Clear message
  // elementInputError.textContent = "";
  // elementDisplay.textContent = "";
  //
  // if (isValid) {
  //   const input = elementInput.value;
  //
  //   try {
  //     const element = filterElement(input, elements);
  //     renderData(element);
  //     elementInput.value = "";
  //   } catch (err) {
  //     elementInputError.textContent = err.message;
  //   }
  // }
});

elementInput.addEventListener("input", () => {
  liveFilter();
});

form.addEventListener("reset", () => {
  clearResult();
});

startApp();
