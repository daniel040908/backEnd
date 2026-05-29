import express from "express"

const router = express.Router()

import {
    listar,
    cadastrar,
    deletar
} from "../controllers/curso.controller.js"

router.get("/listar", listar)

router.post("/cadastrar", cadastrar)

router.delete("/deletar/:id", deletar)

export default router