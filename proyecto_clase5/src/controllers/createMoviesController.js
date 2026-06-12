const ListaPeliculas = require("../db/db");
const { createMovieService } = require("../services/createMovieService");

const createMovie = async (req, res) => {
  try {
    const { body } = req;
    const { titulo, genero, anio_lanzamiento, duracion_minutos, calificacion } =
      body;

    const movie = {
      titulo,
      genero,
      anio_lanzamiento,
      duracion_minutos,
      calificacion,
    };

    console.log("esta llegando la peticion para crear al controllador");

    // ListaPeliculas.push(movie);
    const newMovie = await createMovieService(movie);

    res.status(201).json({
      message: "Se creo la pelicula correctamente",
      newMovie,
    });
  } catch (error) {
    console.log("hay error", error);
  }
};

module.exports = {
  createMovie,
};
