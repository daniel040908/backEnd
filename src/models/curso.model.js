import conexao from "../config/db.js"

export const listarCursos = async () => {
    const [rows] = await conexao.query(
        "SELECT * FROM cursos"
    )

    return rows
}

export const cadastrarCurso = async (nomecurso, periodo) => {
    const [resultado] = await conexao.query(
        "INSERT INTO cursos(nomecurso, periodo) VALUES (?, ?)",
        [nomecurso, periodo]
    )

    return resultado
}

export const deletarCurso = async (id) => {
    const [resultado] = await conexao.query(
        "DELETE FROM cursos WHERE id = ?",
        [id]
    )

    return resultado
}