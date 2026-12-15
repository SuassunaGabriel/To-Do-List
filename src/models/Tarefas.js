import mongoose from "mongoose";


const tarefasSchemas = new mongoose.Schema({

    nome: { type: String },
    usuarioId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "usuarios",
        required: true


    },
    tarefaConcluida: { type: Boolean, default: false }
}, { versionKey: false });


const tarefa = mongoose.model("tarefas", tarefasSchemas);

export default tarefa;