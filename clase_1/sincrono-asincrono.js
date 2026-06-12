//! # Sincronico vs Asyncronismo en js

console.log("1: Inicio");

setTimeout(() => {
  console.log("2: Timeout");
}, 1000);

Promise.resolve().then(() => {
  console.log("3: Promise");
});

console.log("4: Fin");


console.log("==============================================");
console.log("\n\n");

// ! Formas de trabajar el asyncronismo

// const fsPromises = require('fs/promises');

// // Callback
// fs.readFile("leer.txt", "utf8", (err, data) => {
//   if (err) {
//     console.error(err);
//     return;
//   }
//   console.log(data);
// });

// // Promesas
// fsPromises
//   .readFile("leer.txt", "utf8")
//   .then((data) => console.log(data))
//   .catch((err) => console.error(err));

// // Async/Await
// async function readFileAsync() {
//   try {
//     const data = await fsPromises.readFile("leer.txt", "utf8");
//     console.log(data);
//   } catch (err) {
//     console.error(err);
//   }
// }