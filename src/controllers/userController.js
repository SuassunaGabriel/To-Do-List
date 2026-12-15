import { user } from "../models/index.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";


class UserController {


    static async login(req, res, next) {
        try {

            const { email, senha } = req.body;

            const usuario = await user.findOne({ email });


            if (!usuario) {

                return res.status(401).json({ message: "usuario ou senha esta incorreto" });
            }

            const senhaValida = await bcrypt.compare(senha, usuario.senha);


            if (!senhaValida) {

                return res.status(401).json({ message: "usuario ou senha esta incorreto" });
            }

            const token = jwt.sign(
                { id: usuario._id },
                process.env.SENHA_TOKEN,
                { expiresIn: "1d" }

            );

            res.status(200).json({ message: "logado com sucesso", nome: usuario.nome, token: token });

        } catch (error) {
            console.error(error);



            next(error);
        }
    }

    static async criarUsuarios(req, res, next) {

        try {
            const { nome, email, senha } = req.body;

            const usuarioCriado = await user.create({
                nome,
                email,
                senha
            });
            res.status(201).json({ message: "Usuario criado com sucesso ", usuario: usuarioCriado.nome });

        } catch (error) {

            next(error);
        }
    }
}


export default UserController;