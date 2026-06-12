const pool = require("../db/config");

const createMovieService = async (movie) => {
  console.log("que esta llegando pormovie", movie);

  const { titulo, genero, anio_lanzamiento, duracion_minutos, calificacion } = movie;

  const create = await pool.query(
    `
    INSERT INTO peliculas (
      titulo,
      genero,
      anio_lanzamiento,
      duracion_minutos,
      calificacion
    ) values($1, $2, $3, $4, $5)
     RETURNING *
    `,
    [titulo, genero, anio_lanzamiento, duracion_minutos, calificacion],
  );

  console.log(' QUE NOS TRAE create', create);

  return create.rows
};

module.exports = { createMovieService };
