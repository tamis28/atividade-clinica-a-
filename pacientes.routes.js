const pacientesController = require("../controllers/pacientes.controllers");

const express = require("express");
const validate = require("../middlewares/auth");
const { validaMedico, validaAmbos } = require("../middlewares/valida.cargo");

const pacientesRoutes = express.Router();

pacientesRoutes.post("/paciente", validate, validaAmbos, pacientesController.cadastrarPacientes);
pacientesRoutes.put("/pacientes/:id", validate, pacientesController.atualizarPacientes);
pacientesRoutes.get("/paciente", validate, validaMedico, pacientesController.listarPacientes);
pacientesRoutes.get("/paciente/:id", validate, validaMedico, pacientesController.buscarPacientes);
pacientesRoutes.delete("/pacientes/excluir/:id", validate, pacientesController.excluirPacientes);

module.exports = pacientesRoutes;
