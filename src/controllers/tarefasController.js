import { tarefa } from "../models/index.js";

class TarefasController {
    static async criarTarefa(req, res, next) {
        try {
            const idUser = req.user.id;
            const totalTarefas = await tarefa.countDocuments({ usuarioId: idUser });

            if (totalTarefas >= 100) return res.status(403).send({ message: "limite de tarefas atingido, exclua algumas para que possa adicionar novas  " });
            const tarefaCriada = await tarefa.create({
                nome: req.body.nome,
                usuarioId: idUser

            });
            res.status(201).json(tarefaCriada);
        } catch (error) {
            next(error);
        }

    }

    static async listarTarefas(req, res, next) {
        try {

            const listaTarefas = await tarefa.find({ usuarioId: req.user.id });
            res.status(200).json(listaTarefas);


        } catch (error) {
            next(error);
        }
    }

    static async atualizarTarefa(req, res, next) {
        try {
            //PARA EXTRAIR APENAS O CAMPO {NOME, id}
            const { id, nome, tarefaConcluida } = req.body;
            const tarefaAtualizada = await tarefa.findOneAndUpdate(
                { _id: id, usuarioId: req.user.id },
                { nome: nome, tarefaConcluida },
                { new: true }
            );
            if (!tarefaAtualizada) return res.status(404).json({ message: "Não foi possivel encontrar a tarefa." })
            res.status(200).json(tarefaAtualizada);
        } catch (error) {
            next(error);
        }

    }

    static async deletarTarefa(req, res, next) {
        try {


            const { id } = req.body;

            const tarefaDeletada = await tarefa.findOneAndDelete({ _id: id, usuarioId: req.user.id });
            if (!tarefaDeletada) return res.status(404).json({ message: "Não foi possivel encontrar a tarefa." })
            res.status(200).json(tarefaDeletada);
        } catch (error) {
            next(error);
        }
    }
}

export default TarefasController;