const express = require("express");
const app = express();
const port = process.env.PORT || 3000;;

app.use(express.json());

const usuariosRoutes = require("./routes/usuarios");
app.use("/usuarios", usuariosRoutes);

const campanhaRoutes = require("./routes/campanha");
app.use("/campanha", campanhaRoutes);

app.get("/", (req, res) => {
  res.send("Servidor rodando");
});

app.listen(port, () => {
  console.log('Servidor rodando na porta ' + port);
}); 