import TarefasController from "../controllers/tarefasController.js";
import express from "express";
import verificarToken from "../middlewares/autenticacaoToken.js";
import { limiterTarefas } from "../middlewares/limiter.js";

const routes = express.Router();

routes.get("/index", verificarToken, limiterTarefas, TarefasController.listarTarefas);
routes.post("/index", verificarToken, limiterTarefas, TarefasController.criarTarefa);
routes.put("/index", verificarToken, limiterTarefas, TarefasController.atualizarTarefa);
routes.delete("/index", verificarToken, limiterTarefas, TarefasController.deletarTarefa);


export default routes;