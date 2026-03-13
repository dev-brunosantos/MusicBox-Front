export interface IAlunos {
    alunoID: string,
    nome: string,
    matriculas: [
        {
            id: number,
            turma: string,
            instrumento: string,
            dia: string,
            horario: string,
            statusMatricula: string,
            Frequencias: [
                {
                    observacao: string,
                    status: string,
                    dataAula: Date
                }
            ]
        }
    ]
}

export interface IAluno {
    alunoID: string,
    nome: string,
    matriculas: [
        {
            id: number,
            turma: {
                turma: string,
                instrumento: string,
                dia: string,
                horario: string,
            }
            statusMatricula: string,
            Frequencias: [
                {
                    observacao: string,
                    status: string,
                    dataAula: Date
                }
            ]
        }
    ]
}