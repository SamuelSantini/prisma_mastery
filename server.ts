import "dotenv/config";
import {prisma} from "./lib/prisma.ts";
import express from "express";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(cors());


app.get("/usuarios", async (req, res) => {
    const Usuarios = await prisma.usuario.findMany();
    res.json(Usuarios);
});



app.get("/health", async (req, res) => {
    res.status(200).json({ message: "Server is running" });
});


app.get("/usuarios/:id", async (req, res) => {
    const { id } = req.params;
    const Usuario = await prisma.usuario.findUnique({
        where: { id: id },
    });
    res.json(Usuario);
});

app.post("/usuarios", async (req, res) => {
    const { nome, email, senha } = req.body;
    const usuario = await prisma.usuario.create({
        data: { 
            nome,
            email,
            senha,
        },
    });
    res.status(201).json(usuario);
});


app.delete('/usuarios/:id' , async (req, res)=>{
    const { id } = req.params;
    const apagado = await prisma.usuario.delete({
        where: {id : id}
    });

    res.status(200).json(apagado);
});


app.listen(process.env.PORT, () => {
    console.log("Server is running on port 3000");
});