const { getMoviesService } = require("../services/getMoviesService");

const getMoviesController = async (req, res) => {
  const peliculas = await getMoviesService();

  res.send(peliculas);
};

module.exports = {
  getMoviesController,
};
