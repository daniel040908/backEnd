import {
    listarCursos,
    cadastrarCurso,
    deletarCurso
} from "../models/curso.model.js"

export const listar = async (req, res) => {
    try {

        const cursos = await listarCursos()

        res.status(200).json(cursos)

    } catch (error) {

        res.status(500).json({
            erro: error.message
        })

    }
}

export const cadastrar = async (req, res) => {
    try {

        const { nomecurso, periodo } = req.body

        if (!nomecurso || !periodo) {
            return res.status(400).json({
                mensagem: "Preencha todos os campos"
            })
        }

        await cadastrarCurso(nomecurso, periodo)

        res.status(201).json({
            mensagem: "Curso cadastrado"
        })

    } catch (error) {

        res.status(500).json({
            erro: error.message
        })

    }
}

export const deletar = async (req, res) => {
    try {

        const { id } = req.params

        await deletarCurso(id)

        res.status(200).json({
            mensagem: "Curso deletado"
        })

    } catch (error) {

        res.status(500).json({
            erro: error.message
        })

    }
}