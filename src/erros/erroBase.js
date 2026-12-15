
class ErroBase extends Error {
    constructor(mensagem = "Erro no servidor", status = 500) {
        super();
        this.message = mensagem;
        this.status = status;
    }

    enviarResposta(res) {
        res.status(this.status).json({ message: this.message });

    }
}

export default ErroBase;