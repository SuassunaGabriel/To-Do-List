import naoAutorizado from "./naoAutorizado.js";

async function editarTarefa(textoTarefa, id, tarefaConcluida) {

    const token = localStorage.getItem("token");
    textoTarefa.contentEditable = false;
    const textoNovo = textoTarefa.innerText;

    try {

        const textoEnviado = await fetch("http://localhost:3000/index", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "authorization": `bearer ${token}`
            },
            body: JSON.stringify({ nome: textoNovo, id, tarefaConcluida })
        });

        if (textoEnviado.ok) console.log("Tarefa editada com sucesso ");
        if (textoEnviado.status == 401) {

            naoAutorizado()
        }

    } catch (error) {

        console.error(error);
    }
    ;
}

export default editarTarefa