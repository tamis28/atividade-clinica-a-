const express = require("express");
const consultasController = require("../controllers/consultas.controllers");
const validate = require("../middlewares/auth");
const { validaMedico, validaAmbos } = require("../middlewares/valida.cargo");

const consultasRoutes = express.Router();

consultasRoutes.post("/consultas", validate, validaMedico, validaAmbos, consultasController.cadastrarConsulta);
consultasRoutes.get("/consultas", validate, validaMedico, consultasController.listarConsulta);
consultasRoutes.put("/consultas/:id", validate, consultasController.atualizarConsulta);
consultasRoutes.delete("/consultas/:id", validate, consultasController.deletarConsulta);

module.exports = consultasRoutes;
