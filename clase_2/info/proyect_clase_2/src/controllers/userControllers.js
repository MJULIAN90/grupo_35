const { getUsers } = require("../services/userServices");

// body => llega en json
// queryParams => lo que llega en la url despues del signo "?" y se ve como localhost:3000/users?clave=valor
// params => localhost:3000/users/1 => el 1 es el params

const userController = (req, res) => {
  // req vive todo lo que necesimos
  const body = req.body;
  console.log("que no llega por body", body);

  const queries = req.query;
  console.log("que llega por query", queries);

  const params = req.params;
  console.log("vamos a buscar en params a pepito", params);

  const listUsers = getUsers();

  res.status(200).send(listUsers);
};

const userById = (req, res) => {
  const idUser = req.params;

  console.log("el id del usuaruio que queremos es ", idUser);

  res.send("estamos buscando un usuario");
};

const createUserController = (req, res) => {
  // aca vamos a sacar la informacion del body
  const newUser = req.body


  // consumen un servicio que cree un usuario y debemos validar los datos que esten 
}

module.exports = {
  userController,
  userById,
};
