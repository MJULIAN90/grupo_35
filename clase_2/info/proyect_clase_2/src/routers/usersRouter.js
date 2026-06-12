const express = require("express");
// const {Router} = require("express")

const { userController, userById, createUserController } = require("../controllers/userControllers");

const router = express.Router();

router.get("/users/:id", userById);
router.get("/users/", userController);
router.post("/users", createUserController)

module.exports = router;
