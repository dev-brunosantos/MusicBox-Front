import { api } from "../config/axios.config"

export const getAlunos = async () => {
    return await api.get('/aluno') 
}

export const getAlunoByID = async (id: string) => {
    return await api.get(`/aluno/${id}`) 
}

