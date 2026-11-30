const db = require("../config/db");

exports.criarCampanha = async (id_usuario, nome, descricao, data_inicio, data_fim, meta, categoria) => {
    
    const client = await db.connect();

    try {
        await client.query('BEGIN');

        const result = await client.query(
            `
                insert into CAMPANHAS (id_usuario, nome, descricao, data_inicio, data_fim, meta, categoria) 
                values ($1, $2, $3, $4, $5, $6, $7)
                returning id;
            `,
            [id_usuario, nome, descricao, data_inicio, data_fim, meta, categoria]
        );

        await client.query('COMMIT');
        return result.rows[0];
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
}

exports.listarCampanhas = async (id, filters) => {
    let lista_query  = `
        select c.nome, c.arrecadado, c.meta, 
            c.data_inicio, c.data_fim, c.categoria,
            u.nome 
            from campanha c
            join usuarios u 
                on c.id_usuario = u.id
    `;

    let parametros = [];
    let i = 1;

    if (filters.nome)   {  
        lista_query = addwhere(lista_query, i);

        lista_query += `c.nome ilike $${i}`;
        parametros.push(`%${filters.nome}%`);
        i++;
    }

    if (filters.meus)   {  
        lista_query = addwhere(lista_query, i);

        lista_query += `c.id_usuario = $${i}`;
        parametros.push(id);
        i++;
    }

    if (filters.categoria)   {  
        lista_query = addwhere(lista_query, i);

        lista_query += `c.categoria = $${i}`;
        parametros.push(filters.categoria);
        i++;
    }

    const result = await db.query(lista_query, parametros);
    return result.rows;
}

exports.atualizarCampanha = async (campanhaData) => {
    const { nome, descricao, data_inicio, data_fim, meta, categoria } = campanhaData;
    const result = await db.query(
        `
            update CAMPANHAS
            set nome = $1,
                descricao = $2,
                data_inicio = $3,
                data_fim = $4,
                meta = $5,
                categoria = $6
            where id = $7
            returning *;
        `,
        [nome, descricao, data_inicio, data_fim, meta, categoria, id]
    );
    return result.rows[0];
}

exports.deleteCampanha = async (id_usuario, campanha_id) => {
    await db.query(
        `   
        delete from CAMPANHAS
        where id = $1 and id_usuario = $2
        returning *;
        `,
        [campanha_id, id_usuario]
    );}

function addwhere(lista_query, i) {
    if (i === 1) {
        lista_query += ` where`;
    }
    return {lista_query};
}