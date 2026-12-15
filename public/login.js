//FUNCIONALIDADE FRONT-END MODO MATURTINO
import ManipuladorDeErros from "./utils/manipuladorDeErro.js";
import modeExibition from "./utils/modeExibition.js";
modeExibition();
// eslint-disable-next-line no-undef
const formulario = document.querySelector(".formulario");

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const dadosFormulario = {
        // eslint-disable-next-line no-undef
        email: document.querySelector("#email").value,
        // eslint-disable-next-line no-undef
        senha: document.querySelector("#password").value
    };


    try {
        const resposta = await fetch("http://localhost:3000/usuarios/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosFormulario)

        });

        const resultado = await resposta.json();

        if (resposta.ok) {
            localStorage.setItem("nome", resultado.nome);
            localStorage.setItem("token", resultado.token);
            // eslint-disable-next-line no-undef
            window.location.href = "index.html";
        }
        else {
            if (resultado.status !== 429) {
                new ManipuladorDeErros().dadosIncorretos(resultado, formulario, dadosFormulario);
            } else {
                new ManipuladorDeErros().muitasTentativas(resultado, formulario)
            }

        }
    } catch (error) {
        // eslint-disable-next-line no-undef
        alert(`Falha na rede. Verifique se o servidor está rodando. ${error}`);
    }

});