const { loadEnvFile } = require("node:process");
loadEnvFile(".env");

const server = require("./src/server");
const routerGet = require("./src/routers/getRouter");
const routerPost = require("./src/routers/postRouter");
const pool = require('./src/db/config')

const PORT = process.env.PORT;

server.use(routerGet);
server.use(routerPost);

server.listen(PORT, () => {
  console.log("server ejecutandose en el puerto ", PORT);
});
