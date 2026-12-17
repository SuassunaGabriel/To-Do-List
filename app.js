import express from "express";
import connection from "./config/dbConnect.js";
import routes from "./src/routes/index.js";
import cors from "cors";
import tratamentoDeErros from "./src/middlewares/tratamentDeErros.js";





const conexao = await connection();

conexao.on("error", (error) => {
    console.error("falha na conexão", error);
});

conexao.once("open", () => {
    console.log("conexao realizada com sucesso");

});

const app = express();

app.set("trust proxy", 1);
app.use(express.static("public"))
app.use(cors());

routes(app);

app.use(tratamentoDeErros);


export default app;