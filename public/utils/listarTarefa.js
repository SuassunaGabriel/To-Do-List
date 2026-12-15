import criarTarefa from "./criarTarefa.js";
import naoAutorizado from "./naoAutorizado.js";
const token = localStorage.getItem("token");
async function listarTarefas() {

    const formulario = document.querySelector(".formulario__lista");
    try {
        const resposta = await fetch("http://localhost:3000/index", {
            method: "GET",
            headers: {
                //bearer indica o esquema de autenticação que estou usando
                "authorization": `bearer ${token}`
            }
        });

        if (resposta.ok) {
            const tarefasDoBanco = await resposta.json();
            tarefasDoBanco.forEach(tarefa => {
                criarTarefa(formulario, tarefa);
                console.log(tarefa)

            });
        }
        if (resposta.status == 401) {

            naoAutorizado()
        }
    } catch (error) {

        console.error(error);
    }

}

export default listarTarefas