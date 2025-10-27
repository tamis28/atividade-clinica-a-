const db = require("../data/connection");
const crypto = require("node:crypto");

const cadastrarMedico = async (req, res) => {
    const { nome, email, telefone, cpf, endereco, especialidade, senha } = req.body;

    try {
        const senhahash = crypto.createHash('MD5').update(senha).digest('hex').toString();

        const [resultadoUsuario] = await db.query(
            "INSERT INTO medicos VALUES (DEFAULT, ?, ?, ?, ?, ?, ?, ?)",
            [nome, email, telefone, cpf, endereco, especialidade, senha]
        );

        const novoMedico = {
            id: resultadoMedico.insertId,
            nome,
            email,
            especialidade
        };

        res.status(201).json(novoMedico).end();
    } catch (error) {
        res.status(500).json({ message: "Erro ao cadastrar médico", error }).end();
    }
};

const listarMedico = async (req, res) => {
    try {
        const [medicos] = await db.query(`
            SELECT m.id, m.usuario_id, m.especialidade, m.crp, m.criado_em, u.nome, u.email 
            FROM medicos m 
            JOIN usuarios u ON m.usuario_id = u.id
        `);
        res.status(200).json(medicos).end();
    } catch (error) {
        res.status(500).json({ message: "Erro ao listar médicos", error }).end();
    }
};

const atualizarMedico = async (req, res) => {
    const { id } = req.params;
    const { especialidade, crp } = req.body;

    try {
        const [resultado] = await db.query(
            "UPDATE medicos SET especialidade = ?, WHERE id = ?",
            [especialidade, crp, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: "Médico não encontrado" }).end();
        }

        res.status(200).json({ message: "Médico atualizado com sucesso" }).end();
    } catch (error) {
        res.status(500).json({ message: "Erro ao atualizar médico", error }).end();
    }
};

const deletarMedico = async (req, res) => {
    const { id } = req.params;

    try {
        const [medico] = await db.query("SELECT usuario_id FROM medicos WHERE id = ?", [id]);

        if (medico.length === 0) {
            return res.status(404).json({ message: "Médico não encontrado" }).end();
        }

        await db.query("DELETE FROM medicos WHERE id = ?", [id]);

        await db.query("DELETE FROM usuarios WHERE id = ?", [medico[0].usuario_id]);

        res.status(200).json({ message: "Médico deletado com sucesso" }).end();
    } catch (error) {
        res.status(500).json({ message: "Erro ao deletar médico", error }).end();
    }
};

module.exports = {
    cadastrarMedico,
    listarMedico,
    atualizarMedico,
    deletarMedico
};
