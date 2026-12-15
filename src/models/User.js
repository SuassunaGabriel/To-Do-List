import mongoose from "mongoose";
import bcrypt from "bcrypt";
const userSchema = new mongoose.Schema({
    nome: {
        type: String,

    },
    email: {
        type: String,
        unique: true,
    },
    senha: {
        type: String,
        minLength: [8, "O minimo de caracteres deve ser 8"],
        maxLength: [72, "O máximo de caracteres deve ser 72"],

    }

}, { versionKey: false });

userSchema.pre("save", async function (next) {

    if (!this.isModified("senha")) return;
    try {

        this.senha = await bcrypt.hash(this.senha, 10);

    } catch (error) {
        next(error);
    }
});

const user = mongoose.model("usuarios", userSchema);


export { user, userSchema };

