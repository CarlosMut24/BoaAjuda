const usuariosModel = require("../models/usuariosModel");
const bcrypt = require("bcrypt");
const saltRounds = 10;

exports.login = async (dados) =>{
    const { nome, senha } = dados;
    const result = await usuariosModel.login(nome);
    if (!result) {
        throw new Error("Usuário não encontrado ou senha inválida");
    }

    const valido = await bcrypt.compare(senha, result.senha);

    if (!valido) {
        throw new Error("Usuário não encontrado ou senha inválida");
    }

    return result;
} 

exports.cadastrar = async (dados) =>{
    const { nome, senha, email } = dados;

    if (!nome || !senha || !email) {
        throw new Error("Todos os campos são obrigatórios");
    }

    if (senha.length < 8) {
        throw new Error("A senha deve ter pelo menos 8 caracteres");
    }

    const hash = await bcrypt.hash(senha, saltRounds);
    
    await usuariosModel.cadastrar(nome, hash, email);
} 