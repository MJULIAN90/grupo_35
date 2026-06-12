const express = require('express')
const { getMoviesController } = require('../controllers/getMoviesController')

const routerGet = express.Router()

routerGet.get('/peliculas', getMoviesController)

module.exports = routerGet