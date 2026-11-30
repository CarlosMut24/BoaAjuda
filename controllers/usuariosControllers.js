const service = require("../services/usuariosServices");
const logs = require("../middleware/LOGS");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
    try{
        const result = await service.login(req.body);
        
        const token = jwt.sign(
        { id: result.id},
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
        );

        // await logs.registrarLog(
        // req,
        // result.id, 
        // 'Logim', 
        // `O usuario ${result.id} fez logim`,
        // 'empresas, compras',
        // result.id
        // );
    
        res.json({ token });
    }catch (err) {
        res.status(400).send(err.message);
    }
  
};

exports.cadastrar = async (req, res) => {
    try{
        await service.cadastrar(req.body);

        res.send("Cadastro concluido com sucesso");
        
    }catch (err) {
        res.status(400).send(err.message);
    }
  
};
