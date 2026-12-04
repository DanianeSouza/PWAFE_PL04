# cardPers · PL04

Cartão pessoal em React, feito nas aulas de **Programação Web Avançada para Front-End** (PWAFE), ISTEC Porto, 2026/2027.

Nesta prática (PL04 · Efeitos e dados de uma API) a lista de projectos deixa de vir do ficheiro `data/projetos.ts` e passa a vir de uma API, com `useEffect`. O acesso à API fica isolado em `src/services/api.ts`.

**Autora:** Daniane Souza · Desenvolvimento de Software, 2.º ano  
**Docente:** Mário Amorim

## Tecnologias

- React 19 + TypeScript
- Vite
- Tailwind CSS
- React Router

## Funcionalidades

- Projectos obtidos de [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos?_limit=8) e convertidos para o tipo `Projeto`
- Três estados do pedido: a carregar, erro (com o código devolvido) e lista
- Pedido cancelado com `AbortController` quando se sai da página
- Lista de projectos guardada em `useState`
- Botão para alternar entre **Concluído** e **Em curso**
- Botão para **remover** um projecto
- Formulário para **acrescentar** um projecto, com validação do nome vazio
- Filtro por estado (Todos, Concluídos, Em curso) e pesquisa por nome, a funcionar em conjunto
- Contadores no título (visíveis, total e concluídos), calculados a partir da lista

## Páginas

| Rota | Página |
|------|--------|
| `/` | Cartão de perfil |
| `/perfil` | Perfil com a lista de projectos |
| `/detalhes` | Sobre mim e contactos |
| `/contador` | Contador com `useState` |

## Como correr

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura

```
src/
├── components/     componentes reutilizáveis (Avatar, Etiqueta, Seccao)
├── data/           tipo Projeto e dados do perfil
├── pages/          páginas das rotas
└── services/
    └── api.ts      endereço da API, pedido e conversão para Projeto
```

## Uso de IA

Ver [`AI_USAGE.md`](AI_USAGE.md).
