const express = require("express");
const medicosController = require("../controllers/medicos.controllers");
const validate = require("../middlewares/auth");
const { validaAdministrador } = require("../middlewares/valida.cargo");

const medicosRoutes = express.Router();

medicosRoutes.post("/medicos",validate, validaAdministrador, medicosController.cadastrarMedico);
medicosRoutes.get("/medicos", validate, validaAdministrador, medicosController.listarMedico);
medicosRoutes.put("/medicos/:id", validate, validaAdministrador, medicosController.atualizarMedico);
medicosRoutes.delete("/medicos/:id", validate, validaAdministrador, medicosController.deletarMedico);

module.exports = medicosRoutes;
