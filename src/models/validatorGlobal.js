import mongoose from "mongoose";

const tags = /[<>]/;
mongoose.Schema.Types.String.set("validate",
    {
        validator: (valor) => {
            if (valor.trim() == "" || tags.test(valor)) return false;
            return true;
        },
        message: ({ path, value }) => {
            if (value == "") return `O campo ${path} esta em branco`;
            return `O campo ${path} esta com valores errados.`;
        }
    });




