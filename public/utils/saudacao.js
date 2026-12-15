function saudacao() {

    const container = document.querySelector(".container__principal");
    const nomeUsuario = localStorage.getItem("nome");
    const campoNome = document.createElement("h1");
    campoNome.innerText = `Olá seja bem-vindo ${nomeUsuario}`;
    campoNome.classList.add("bemVindo");
    container.prepend(campoNome);


}

export default saudacao;

