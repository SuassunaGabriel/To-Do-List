import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORTA;

app.listen(PORT, () => {
    console.log("esta funcionando ");
});