const form = document.getElementById("element-form");
const elementInput = document.getElementById("element-input");
const elementInputError = document.getElementById("element-input-error");
const elementDisplay = document.getElementById("element-display");
import { getData } from "./element-data.js";
import { filterElement } from "./js-html-functions.js";
import { renderData, renderNoResult, clearResult } from "./html-dom.js";

let elementsArray = [];
let elements;

form.noValidate = true;
async function startApp() {
  elements = await getData();
  elementsArray = await getData();
}

function liveFilter() {
  const query = elementInput.value;

  const matches = filterElement(query, elementsArray);

  if (!query.trim()) {
    clearResult();
    return;
  }

  if (matches.length === 0) {
    renderNoResult();
    return;
  }

  renderData(matches);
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

elementInput.addEventListener("elementInput", () => {
  liveFilter();
});

startApp();
