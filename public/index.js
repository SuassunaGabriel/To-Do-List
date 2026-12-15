import criarTarefa from "./utils/criarTarefa.js";
import saudacao from "./utils/saudacao.js";
import listarTarefas from "./utils/listarTarefa.js";
import ManipuladorDeErros from "./utils/manipuladorDeErro.js"
import naoAutorizado from "./utils/naoAutorizado.js";
const token = localStorage.getItem("token");
if (!token) window.location.href = "login.html";
saudacao();


const formulario = document.querySelector(".formulario__lista");


formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const textoEnviado = { nome: document.querySelector("#texto").value };

    try {
        const resposta = await fetch("http://localhost:3000/index", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "authorization": `Bearer ${token}`
            },
            body: JSON.stringify(textoEnviado)
        });
        const resultado = await resposta.json();
        if (resposta.ok) {
            criarTarefa(formulario, resultado);

        } else if (resposta.status == 401) {

            naoAutorizado()
        } else {

            new ManipuladorDeErros().muitasTentativas(resultado, formulario)
        }
    } catch (error) {

        console.error(`Falha na rede. Verifique se o servidor está rodando. ${error}`);
    }

});

window.addEventListener("DOMContentLoaded", listarTarefas);



