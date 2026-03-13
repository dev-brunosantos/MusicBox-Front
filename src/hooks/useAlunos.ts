import { getAlunoByID, getAlunos } from "../services/alunoServices"

export const useAlunos = () => {
    const listaAlunos = async () => {
        const response = await getAlunos();
        return response.data;
    }

    const buscaAlunoID = async (id: string) => {
        const response = await getAlunoByID(id);
        return response.data;
    }

    return {
        listaAlunos,
        buscaAlunoID
    }
}