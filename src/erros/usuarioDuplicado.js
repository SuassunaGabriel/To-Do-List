import ErroBase from "./erroBase.js";

class UsuarioDuplicado extends ErroBase {
    constructor() {
        super("Esse email já existe", 409);

    }

}


export default UsuarioDuplicado;