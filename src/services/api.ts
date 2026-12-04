import type { Projeto } from "../data/projetos";

// O endereço da API vive só aqui. Se mudar, muda-se neste ficheiro
const URL_API = "https://jsonplaceholder.typicode.com/todos?_limit=8";

// O formato em que a API devolve as tarefas.
// Não é o nosso tipo Projeto: é o deles.
type TarefaDaApi = {
  id: number;
  title: string;
  completed: boolean;
};

// Converte uma tarefa da API num Projeto nosso
function paraProjeto(tarefa: TarefaDaApi): Projeto {
  return {
    id: tarefa.id,
    nome: tarefa.title,
    descricao: "Projecto importado da API",
    tecnologias: ["React"],
    concluido: tarefa.completed,
  };
}

// O sinal vem de fora: quem chama é que sabe quando cancelar.
export async function obterProjetos(sinal: AbortSignal): Promise<Projeto[]> {
  // Faz a requisição à API
  const resposta = await fetch(URL_API, { signal: sinal });

  // O fetch não lança o erro automaticamente, por isso é preciso verificar o status da resposta
  if (!resposta.ok) {
    throw new Error(`Erro na requisição: ${resposta.status}`);
  }

  // Converte a resposta JSON numa lista de tarefas
  const tarefas: TarefaDaApi[] = await resposta.json();

  // Devolve cada tarefa já convertida num Projeto
  return tarefas.map(paraProjeto);
}
