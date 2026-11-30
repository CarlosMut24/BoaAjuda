const express = require("express");
const router = express.Router();

const controller = require("../controllers/usuariosController");

router.post("/login", controller.login);
router.post("/cadastrar", controller.cadastrar);
module.exports = router;