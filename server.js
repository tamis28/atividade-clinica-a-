require("dotenv").config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

const pacientesRoutes = require('./src/routes/pacientes.routes');
const medicosRoutes = require("./src/routes/medicos.routes");
const consultasRoutes = require("./src/routes/consultas.routes");
const loginRoutes = require("./src/routes/login.routes");

app.use(express.json());
app.use(cors());

app.use(pacientesRoutes);
app.use(medicosRoutes);
app.use(consultasRoutes);
app.use(loginRoutes);

app.listen(port, () => {
    console.log("Servidor online na " + port);
})