import mongoose from "mongoose";
import ErroBase from "../erros/erroBase.js";
import RequisicaoIncorreta from "../erros/requisicaoIncorreta.js";
import ErroValidacao from "../erros/erroValidacao.js";
import UsuarioDuplicado from "../erros/usuarioDuplicado.js";

// eslint-disable-next-line no-unused-vars
function tratamentoDeErros(error, req, res, next) {
    if (error instanceof mongoose.Error.CastError) {
        new RequisicaoIncorreta().enviarResposta(res);
    }
    else if (error instanceof mongoose.Error.ValidationError) {
        new ErroValidacao(error).enviarResposta(res);
    } else if (error.code == 11000) {

        new UsuarioDuplicado().enviarResposta(res);
    }


    else {
        new ErroBase().enviarResposta(res);

    }
}

export default tratamentoDeErros;