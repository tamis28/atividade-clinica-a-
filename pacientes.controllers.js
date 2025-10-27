const db = require("../data/connection");

const cadastrarPacientes = async (req, res) => {
    const { nome, email, telefone, cpf, endereco} = req.body;

    try {
        const resultado = await db.query("INSERT INTO pacientes VALUES (DEFAULT, ?, ?, ?, ?, ?)", [nome, email, telefone, cpf, endereco]);

        const novoPacientes = {
            id: resultado[0].insertId,
            nome: nome,
            email: email,
            telefone: telefone,
            cpf: cpf,
            endereco: endereco
        };
       
        res.status(201).json(novoPacientes).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const listarPacientes = async (req, res) => {
    try {
        const lista = await dataPacientes.query("SELECT * FROM pacientes");
        res.json(lista[0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};

const buscarPacientes = async (req, res) => {
    try {
        const idPacientes = req.params.id;
        const pacientes = await dataPacientes.query("SELECT * FROM pacientes WHERE id = ?", [idPacientes]);
        res.json(pacientes[0][0]).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};

const atualizarPacientes = async (req, res) => {
    const id = req.params.id;
    const { user_id } = req.body;

    try {
        const update = await dataPacientes.query(
            "UPDATE pacientes SET user_id = ? WHERE id = ?",
            [user_id, id]
        );

        const info = {
            msg: update[0].affectedRows === 1 ? "Atualizado com sucesso!" : "Paciente não encontrado!"
        };

        res.status(200).json(info).end();
    } catch (error) {
        console.log(error);
        res.status(500).end();
    }
};

const excluirPacientes = async (req, res) => {
    const id = req.params.id;

    try {
        const remove = await dataPacientes.query("DELETE FROM pacientes WHERE id = ?", [id]);
        console.log(remove);
        res.status(200).end();
    } catch (error) {
        console.log(error);

        const err = { msg: "" };
        if (error.errno === 1451) {
            err.msg = "Paciente com locação registrada";
        }

        res.status(500).json(err).end();
    }
};

module.exports = {
    cadastrarPacientes,
    listarPacientes,
    buscarPacientes,
    atualizarPacientes,
    excluirPacientes
};
