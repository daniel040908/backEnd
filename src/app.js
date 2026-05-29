import express from "express"
import cors from "cors"

const app = express()

app.use(cors())

app.use(express.json())

import cursoRoutes from "./routes/curso.routes.js"

app.use("/cursos", cursoRoutes)

export default app