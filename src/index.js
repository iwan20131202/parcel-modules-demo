import { add , mul } from "./math.js";

console.log("Результат додавання:", add(5, 7));
console.log("Результат множення:", mul(3, 4));

document.body.innerHTML = `
  <h1>Parcel + ES Modules</h1>
  <p>5 + 7 = ${add(5, 7)}</p>
  <p>3 × 4 = ${mul(3, 4)}</p>
`;
