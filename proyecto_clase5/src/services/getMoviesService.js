const pool = require("../db/config.js");
const ListaPeliculas = require("../db/db.js");

const getMoviesService = async () => {
  const listaPeliculas = await pool.query(
    "SELECT * FROM peliculas ORDER BY id asc",
  );

  return listaPeliculas.rows;
};

module.exports = { getMoviesService };
