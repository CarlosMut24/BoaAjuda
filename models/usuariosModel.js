const db = require("../config/db");

exports.login = async (nome) =>{
    const result = await db.query(
        `
        select id, tipo, senha from USUARIOS 
        where email = $1
        and desativado = false;
        `,
        [nome]
    );
    if (!result) {
        throw new Error("Usuário não encontrado");
    };
    return result.rows[0]; 
}

exports.cadastrar = async (nome, senha, email) => {
    await db.query(
        `
        insert into USUARIOS (nome, senha, email) 
        values ($1, $2, $3)
        returning id, tipo, senha;
        `,
        [nome, senha, email]
    );
}