const server = require("./src/config/server");
const { routerProducts, routerUsers } = require("./src/routers/index");

const PORT = 3000;

server.use(routerProducts);
server.use(routerUsers);

server.listen(PORT, () => {
  console.log("el servidor esta correctamente");
});
