import naoAutorizado from "./naoAutorizado.js"

async function apagarTarefa(id) {
    console.log(id);
    const token = localStorage.getItem("token")
    try {

        // eslint-disable-next-line no-unused-vars
        const tarefaApagada = await fetch("http://localhost:3000/index", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "authorization": `bearer ${token}`
            },
            body: JSON.stringify({ id })
        });
        if (tarefaApagada.ok) console.log("Tarefa apagada com sucesso !")
        if (tarefaApagada.status == 401) {

            naoAutorizado()
        }
    } catch (error) {

        console.error(`erro: ${error}`);
    }
}

export default apagarTarefa