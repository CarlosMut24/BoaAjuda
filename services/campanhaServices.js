const { compare } = require("bcrypt");
const campanhaModel = require("../models/campanhaModel");

exports.criarCampanha = async (id_usuario, nome, descricao, data_inicio, data_fim, meta, categoria) => {
    if (!nome || !descricao || !data_inicio || !data_fim || !meta || !categoria) {
        throw new Error("Todos os campos são obrigatórios");
    }

    if (meta < 0) {
        throw new Error("A meta deve ser um valor positivo");
    }

    if (new Date(data_inicio) > new Date(data_fim)) {
        throw new Error("A data de início deve ser anterior à data de fim");
    }

    await campanhaModel.create({ id_usuario, nome, descricao, data_inicio, data_fim, meta, categoria });
};

exports.listarCampanhas = async (id, filters) => {
    return await campanhaModel.findAll(id, filters);
};

exports.atualizarCampanha = async (campanhaData) => {
    if (new Date(campanhaData.data_inicio) > new Date(campanhaData.data_fim)) {
        throw new Error("A data de início deve ser anterior à data de fim");
    }

    if (meta < 0) {
        throw new Error("A meta deve ser um valor positivo");
    }

    await campanhaModel.update(campanhaData);
};

exports.deleteCampanha = async (id_usuario, campanha_id) => {
    await campanhaModel.delete(id_usuario,campanha_id);
}