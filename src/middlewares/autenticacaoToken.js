import jwt from "jsonwebtoken";

const verificarToken = (req, res, next) => {
    const pegaTokenNoHeader = req.headers["authorization"];
    const tokenTexto = pegaTokenNoHeader && pegaTokenNoHeader.split(" ")[1];

    if (!tokenTexto) return res.status(401).json({ message: "acesso negado" });

    try {
        const chaveSecreta = process.env.SENHA_TOKEN;
        const decodificado = jwt.verify(tokenTexto, chaveSecreta);


        req.user = decodificado;

        next();


    } catch (error) {


        res.status(401).json({ message: ` Token Inválido ou expirado` });
    }
};


export default verificarToken;