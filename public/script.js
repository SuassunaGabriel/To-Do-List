//FUNCIONALIDADE FRONT-END MODO MATURTINO
import modeExibition from "./utils/modeExibition.js";
import ManipuladorDeErros from "./utils/manipuladorDeErro.js";
modeExibition();
//SELECIONANDO O FORMULARIO 
// eslint-disable-next-line no-undef
const formulario = document.querySelector(".formulario");
//FAZENDO TODA A LÓGICA DA REQUISIÇÃO
formulario.addEventListener("submit", async (evento) => {
    //IMPEDE DE RECARREGAR A PAGINA SEM FAZER TODO O CÓDIGO ABAIXO
    evento.preventDefault();

    //CAPTURA DOS DADOS 
    const dadosDeCadastro = {
        // eslint-disable-next-line no-undef
        nome: document.querySelector("#nome").value,
        // eslint-disable-next-line no-undef
        email: document.querySelector("#email").value,
        // eslint-disable-next-line no-undef
        senha: document.querySelector("#password").value
    };
    const camposDoCadastro = {
        // eslint-disable-next-line no-undef
        nome: document.querySelector("#campo-nome"),
        // eslint-disable-next-line no-undef
        email: document.querySelector("#campo-email"),
        // eslint-disable-next-line no-undef
        senha: document.querySelector("#campo-senha")
    };



    try {
        //ENVIANDO PARA O BANCO
        const resposta = await fetch("http://localhost:3000/usuarios", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosDeCadastro)
        });
        const resultado = await resposta.json();


        if (resposta.ok) {
            // eslint-disable-next-line no-undef
            window.location.href = "login.html";
        } else {
            new ManipuladorDeErros().campoErrado(resultado, camposDoCadastro);
        }

    } catch (error) {
        // eslint-disable-next-line no-undef
        alert(`Falha na rede. Verifique se o servidor está rodando. ${error}`);
    }
});



