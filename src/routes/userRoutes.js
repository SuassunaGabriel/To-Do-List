import UserController from "../controllers/userController.js";
import express from "express";
import { limiterUsuarios } from "../middlewares/limiter.js";


const routes = express.Router();
routes.post("/usuarios/login", limiterUsuarios, UserController.login);
routes.post("/usuarios", limiterUsuarios, UserController.criarUsuarios);



export default routes; 