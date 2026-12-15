import apagarTarefa from "./apagarTarefa.js";
import editarTarefa from "./editarTarefa.js";

function criarTarefa(formulario, dadosDaTarefa) {
    document.querySelectorAll(".mensagem-erro").forEach(mensagem => mensagem.remove())
    const buttonEditar = document.createElement("span");
    buttonEditar.classList.add("editar");
    const buttonApagar = document.createElement("span");
    buttonApagar.classList.add("apagar");
    const texto = document.createElement("p");
    texto.classList.add("texto__checkbox");

    const tarefa = document.createElement("div");
    tarefa.classList.add("container__tarefa", "campo");



    const left = document.createElement("div");

    const right = document.createElement("div");
    left.classList.add("leftLabel");
    right.classList.add("rigthLabel");

    const checkbox = document.createElement("input");
    checkbox.classList.add("checkbox");
    checkbox.type = "checkbox";
    if (dadosDaTarefa.tarefaConcluida == true) checkbox.checked = true
    texto.innerText = dadosDaTarefa.nome;
    formulario.appendChild(tarefa);
    left.append(checkbox, texto);
    right.append(buttonEditar, buttonApagar);
    tarefa.append(left, right);

    buttonEditar.addEventListener("click", () => {
        //ISSO FAZ QUE O TEXTO DENTRO DA TAG <P> FIQUE EDITAVEL 
        texto.contentEditable = true;
        texto.focus();
    });
    texto.addEventListener("blur", () => editarTarefa(texto, dadosDaTarefa._id))

    buttonApagar.addEventListener("click", async () => {

        apagarTarefa(dadosDaTarefa._id)
        tarefa.remove();
    });

    checkbox.addEventListener("click", () => {
        if (checkbox.checked) {

            editarTarefa(texto, dadosDaTarefa._id, true)
        } else {
            editarTarefa(texto, dadosDaTarefa._id, false)
        }
    })
    console.log(dadosDaTarefa)
}

export default criarTarefa