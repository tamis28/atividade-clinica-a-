const db = require("../data/connection");

const cadastrarConsulta = async (req, res) => {
    const { paciente_id, medico_id, data, hora, status } = req.body;

    try {
        const resultado = await db.query(
            "INSERT INTO consultas (paciente_id, medico_id, data, hora, status) VALUES (?, ?, ?, ?, NOW())",
            [paciente_id, medico_id, data, hora, status]
        );

        const novaConsulta = {
            id: resultado[0].insertId,
            paciente_id,
            medico_id,
            data,
            hora,
            status
        };

        res.status(201).json(novaConsulta).end();
    } catch (error) {
        res.status(500).json({ message: "Erro ao criar consulta", error }).end();
    }
};

const listarConsulta = async (req, res) => {
    try {
        const [consultas] = await db.query("SELECT * FROM consultas");
        res.status(200).json(consultas).end();
    } catch (error) {
        res.status(500).json({ message: "Erro ao listar consultas", error }).end();
    }
};

const atualizarConsulta = async (req, res) => {
    const { id } = req.params;
    const { data, hora, status } = req.body;

    try {
        const [resultado] = await db.query(
            "UPDATE consultas SET data_hora = ?, status = ? WHERE id = ?",
            [data, hora, status, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: "Consulta não encontrada" }).end();
        }

        res.status(200).json({ message: "Consulta atualizada com sucesso" }).end();
    } catch (error) {
        res.status(500).json({ message: "Erro ao atualizar consulta", error }).end();
    }
};

const deletarConsulta = async (req, res) => {
    const { id } = req.params;

    try {
        const [resultado] = await db.query("DELETE FROM consultas WHERE id = ?", [id]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: "Consulta não encontrada" }).end();
        }

        res.status(200).json({ message: "Consulta deletada com sucesso" }).end();
    } catch (error) {
        res.status(500).json({ message: "Erro ao deletar consulta", error }).end();
    }
};

module.exports = {
    cadastrarConsulta,
    listarConsulta,
    atualizarConsulta,
    deletarConsulta
};
