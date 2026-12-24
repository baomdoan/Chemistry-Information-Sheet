export function filterElement(userInput, elementIndexes) {
  const input = String(userInput).trim().toLowerCase();

  if (!input)
    throw new Error(
      "Invalid response. Please enter an element name, symbol or atomic number.",
    );

  let element;

  const num = Number(input);
  if (!isNaN(num)) {
    if (num < 1 || num > 118) {
      throw new Error("Please enter a valid Element Number between 1 and 118!");
    }
    element = elementIndexes.elementByNumber.get(num);
  } else if (input.length <= 2) {
    element = elementIndexes.elementBySymbol.get(input);
  } else {
    element = elementIndexes.elementByName.get(input);
  }

  if (!element) throw new Error("Element not found");

  return element;
}

export function liveFilterElement(userInput, elements) {
  const input = String(userInput).trim().toLowerCase();

  if (!input) return [];

  return elements.filter((element) => {
    const id = String(element.AtomicNumber);
    const name = element.Name.toLowerCase();
    const symbol = element.Symbol.toLowerCase();

    return (
      id.startsWith(input) || name.includes(input) || symbol.includes(input)
    );
  });
}
