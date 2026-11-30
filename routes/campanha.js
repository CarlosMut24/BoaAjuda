const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const controller = require("../controllers/campanhaControllers");

router.post("/criar", auth, controller.criarCampanha);
router.get("/listar", auth, controller.listarCampanhas);
router.put("/atualizar/", auth, controller.atualizarCampanha);
router.delete("/deletar/:id", auth, controller.deleteCampanha);
module.exports = router;