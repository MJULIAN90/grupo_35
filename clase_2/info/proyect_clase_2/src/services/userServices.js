const users = [
  {
    id: 1,
    name: "pedro",
  },
  {
    id: 2,
    name: "juan",
  },
];

const getUsers = () => {
  return users;
};

const getUserById = (id) => {
    // agragar validaciones para ver que id sea un numero, que sea valido
}



module.exports = {
    getUsers
}



// TODO: Exports

//! Command js
// module.exports = {
//     getUsers
// }

//! ECMA 6
// export {
//     getUsers
// }


// TODO: Imports

//! Command js
// const userController = require("../controllers/user")

//! ECMA 6
// import {userController} from ("../controllers/user")