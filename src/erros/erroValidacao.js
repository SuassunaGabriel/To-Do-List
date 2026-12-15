
import requisicaoIncorreta from "./requisicaoIncorreta.js";

class ErroValidacao extends requisicaoIncorreta {
    constructor(error) {
        const mensagemErro = Object.values(error.errors).map(error => {
            if (error.name === "CastError") {
                return `O valor fornecido para o campo ${error.path} esta vazio `;
            }
            return error.message;
        }).join("; ");
        super(`Os seguites erros foram encontrados: ${mensagemErro}`);



    }
}


export default ErroValidacao;