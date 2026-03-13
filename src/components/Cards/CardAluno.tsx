import { IAlunos } from "@/src/interfaces/IAlunos"
import { Button, Card } from "antd"
import { FaPlusCircle } from "react-icons/fa";

interface CardAlunosProps {
  aluno: IAlunos;
  alunoDetalhes: (id: string) => void;
}

export const CardAluno = ({ aluno, alunoDetalhes }: CardAlunosProps) => {

  return (
    <Card
      title={aluno.nome}
      extra={
        <Button onClick={() => {
          alunoDetalhes(aluno.alunoID)
        }}
        >
          Detalhes
        </Button>
      }
    >
      <div className="flex flex-col items-center justify-center">
        <div className="w-full flex items-center justify-between">
          <p className="w-1/2 font-bold text-[18px]">Turma:</p>
          <p className="w-1/2 ">{aluno.matriculas[0].turma}</p>
        </div>

        <div className="w-full flex items-center justify-between">
          <p className="w-1/2 ">{aluno.matriculas[0].dia}</p>
          <p className="w-1/2 ">{aluno.matriculas[0].horario}</p>
        </div>

        <button className="w-full h-12 mt-10 border rounded-md flex gap-4 items-center justify-evenly  text-[20px] font-bold" onClick={() => alert("Funcinou")}>
            Frequencia
            <FaPlusCircle size={35} />
          </button>
      </div>
    </Card>
  )
}