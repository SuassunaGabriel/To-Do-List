class ManipuladorDeErros {
    constructor(mensagem = "Algum campo deu erro") {
        this.mensagem = mensagem;
    }
    mensagemErro(texto, campo) {
        // eslint-disable-next-line no-undef
        const mensagemDeErro = document.createElement("p");
        mensagemDeErro.innerText = texto;
        mensagemDeErro.classList.add("mensagem-erro");
        campo.appendChild(mensagemDeErro);
    }
    campoErrado(resultado, camposDoCadastro) {

        const { nome, email, senha } = camposDoCadastro;
        // eslint-disable-next-line no-undef
        document.querySelectorAll(".mensagem-erro").forEach(mensagem => mensagem.remove());
        if (resultado.message == "Esse email já existe") {
            return this.mensagemErro(resultado.message, email);
        }
        const mensagem = Object.values(resultado);
        const campo = mensagem[0].split(":");
        const filtroCampo = campo[1].split(";");

        if (filtroCampo.some(campo => campo.includes("nome"))) this.mensagemErro(filtroCampo.filter(frase => frase.includes("nome")), nome);
        if (filtroCampo.some(campo => campo.includes("email"))) this.mensagemErro(filtroCampo.filter(frase => frase.includes("email")), email);
        if (filtroCampo.some(campo => campo.includes("senha"))) this.mensagemErro(filtroCampo.filter(frase => frase.includes("senha")), senha);
        if (filtroCampo.some(campo => campo.includes("caracteres"))) this.mensagemErro(filtroCampo.filter(frase => frase.includes("caracteres")), senha);
    }
    dadosIncorretos(resultado, formulario) {
        // eslint-disable-next-line no-undef
        document.querySelectorAll(".mensagem-erro").forEach(mensagem => mensagem.remove());

        if (Object.values(resultado).some(dado => dado.includes("usuario") || dado.includes("senha"))) {

            const mensagemDeErro = document.createElement("p");
            mensagemDeErro.innerText = resultado.message;
            mensagemDeErro.classList.add("mensagem-erro");
            mensagemDeErro.style.textAlign = "center";
            formulario.appendChild(mensagemDeErro);
        }

    }
    muitasTentativas(resultado, formulario) {

        document.querySelectorAll(".mensagem-erro").forEach(mensagem => mensagem.remove());

        const mensagemDeErro = document.createElement("p");
        mensagemDeErro.innerText = resultado.message;
        mensagemDeErro.classList.add("mensagem-erro");
        mensagemDeErro.style.textAlign = "center";
        formulario.prepend(mensagemDeErro);
    }

}

export default ManipuladorDeErros;