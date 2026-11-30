const service = require("../services/campanhaServices");

exports.criarCampanha = async (req, res) => {
    try {
        const id_usuario = req.usuario.id;
        const { nome, descricao, data_inicio, 
            data_fim, meta, categoria} = req.body;

        await service.criarCampanha({ 
            id_usuario,
            nome,
            descricao,
            data_inicio,
            data_fim,
            meta,
            categoria
        });

        res.json("Campanha criada com sucesso");
    } catch (err) {
        res.status(400).send(err.message);
    }
};

exports.listarCampanhas = async (req, res) => {
    try {
        const result = await service.listarCampanhas(req.usuario.id, req.body);
        res.json(result);
    } catch (err) {
        res.status(400).send(err.message);
    }
};

exports.atualizarCampanha = async (req, res) => {
    try {
        await service.atualizarCampanha(req.body);

        res.json("Campanha atualizada com sucesso");
    } catch (err) {
        res.status(400).send(err.message);
    }
};      

exports.deleteCampanha = async (req, res) => {
    try {
        await service.deleteCampanha(req.usuario.id, req.params.id);

        res.json("Campanha deletada com sucesso");
    } catch (err) {
        res.status(400).send(err.message);
    }
}