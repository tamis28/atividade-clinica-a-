const validaAdministrador = (req, res, next) => {
    const cargo = req.headers['cargo'];

    if (cargo && usuario.cargo.toLowerCase() === 'administrador') {
        next();
    }else{
        res.status(401).json({
            msg: "usuario sem permissao"
        }).end();
    }
};

const validaAtendente = (req, res, next) => {
    const cargo = req.headers['cargo'];

    if (cargo && usuario.cargo.toLowerCase() === 'atendente') {
        next();
    }else{
        res.status(401).json({
            msg: "usuario sem permissao"
        }).end();
    }
};

const validaMedico = (req, res, next) => {
    const cargo = req.headers['cargo'];

    if (cargo && usuario.cargo.toLowerCase() === 'medico') {
        next();
    }else{
        res.status(401).json({
            msg: "usuario sem permissao"
        }).end();
    }
};

const validaAmbos = (req, res, next) => {
    const usuario = req.headers['user'];

    if (usuario.cargo.toLowerCase() == "atendente" && usuario.cargo.toLowerCase() === "administrador") {
        res.status(401).json({
            msg: "usuario sem permissao"
        }).end();
    }else{
        next();
    }
};

module.exports = {
    validaAdministrador,
    validaAtendente,
    validaMedico,
    validaAmbos
};