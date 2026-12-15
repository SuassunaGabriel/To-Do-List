import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs}"],
        plugins: { js },
        extends: ["js/recommended"],
        languageOptions: { globals: globals.node },
        rules: {
            "indent": ["error", 4],           // Obriga o uso de 2 espaços para indentação
            "quotes": ["error", "double"],    // Obriga o uso de aspas duplas (como você usou no req.body)
            "semi": ["error", "always"],      // Obriga o ponto e vírgula no final das linhas
            "no-console": "off",              // Permite console.log (essencial para o seu debug atual)
            "no-unused-vars": "warn",          // Transforma erro de variável não usada em apenas um aviso
            "no-alert": "off",
            "no-document": "off"
        },
        "env": {
            "browser": true
        }




    }

]);
