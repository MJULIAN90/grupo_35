const { Router } = require("express");

const routerProducts = Router();
console.log('hola syo el router');

routerProducts.get("/products", (req, res) => {
  res.send("hola soy el controller de productos");
});

module.exports = routerProducts;
