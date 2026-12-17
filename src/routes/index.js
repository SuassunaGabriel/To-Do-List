import express from "express";
import usuarios from "./userRoutes.js";
import tarefas from "./tarefasRoutes.js";


const routes = (app) => {
    app.route("/").get((req, res) => res.redirect("/login.html"));

    app.use(express.json(), usuarios, tarefas);
};

export default routes;