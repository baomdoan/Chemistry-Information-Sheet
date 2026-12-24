const container = document.getElementById("element-display");
const message = document.getElementById("element-message");

export function clearResult() {
  container.textContent = "";
  message.textContent = "";
}

export function renderNoResult() {
  container.textContent = "";
  message.textContent = "No matching element found.";
}

export function renderData(elementData) {
  container.textContent = "";
  message.textContent = "";

  const unorderList = document.createElement("ul");

  Object.entries(elementData).forEach(([key, value]) => {
    const listElement = document.createElement("li");
    if (key === "CPKHexColor") return;

    listElement.textContent = `${key.replace(/([A-Z])/g, " $1").trim()}: ${value ? value : 0}`;
    if (key === "AtomicMass") {
      listElement.textContent = `${key.replace(/([A-Z])/g, " $1").trim()}: ${value ? value + "\u00B5" : "N/A"}`;
    }
    if (key === "IonizationEnergy" || key === "ElectronAffinity") {
      listElement.textContent = `${key.replace(/([A-Z])/g, " $1").trim()}: ${value ? value + " eV" : "N/A"}`;
    }
    if (key === "AtomicRadius") {
      listElement.textContent = `${key.replace(/([A-Z])/g, " $1").trim()}: ${value ? value + " pm" : "N/A"}`;
    }
    if (key === "MeltingPoint" || key === "BoilingPoint") {
      listElement.textContent = `${key.replace(/([A-Z])/g, " $1").trim()}: ${value ? value + " K" : "N/A"}`;
    }
    if (key === "Density") {
      listElement.textContent = `${key.replace(/([A-Z])/g, " $1").trim()}: ${value ? value + "g/cm\u00B3" : 0}`;
    }
    unorderList.appendChild(listElement);
  });

  container.appendChild(unorderList);
}
//
// export function renderElementList(elementData) {
//   container.textContent = "";
//   message.textContent = "";
//
//   const list = document.createElement("ul");
//
//   elementData.forEach((element) => {
//     const item = document.createElement("li");
//     item.textContent = `${element.AtomicNumber} - ${element.Name}`;
//     list.appendChild(item);
//   });
//   container.appendChild(list);
// }
