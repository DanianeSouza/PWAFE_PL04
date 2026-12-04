# Uso de IA · PL03

- **Ferramenta:** Claude
- **O que pedi:** ajuda a concluir a PL03 (estado, eventos e formulários) no cardPers.
- **O que foi alterado:**
  - `src/pages/PerfilPage.tsx`: funções `alternarProjeto` (map + spread) e `removerProjeto` (filter); botões Concluir/Reabrir e Remover em cada cartão; contadores no título calculados a partir da lista (visíveis, total, concluídos).
  - `respostas.md`: tabela do exercício 5 e resposta do exercício 2.
- **O que verifiquei:** `npm run build` sem erros; as mensagens do exercício 5 foram obtidas a correr o `Erros.tsx` de verdade.

# Uso de IA · PL04

- **Ferramenta:** Claude
- **O que pedi:** ajuda a concluir a PL04 (efeitos e dados de uma API) no cardPers, mantendo o código e os comentários que já existiam.
- **O que foi alterado:**
  - `src/services/api.ts` (novo): `URL_API`, tipo `TarefaDaApi`, conversão `paraProjeto` e função `obterProjetos(sinal)`.
  - `src/pages/PerfilPage.tsx`: removidos o tipo `Utilizador`, o `URL_API`, o estado `dados` e a secção «Utilizadores da API»; `listaProjetos` passa para junto dos outros estados e começa vazia; o efeito chama `obterProjetos`; ecrãs de a carregar e de erro à volta da grelha; comentário do efeito com `[filtro]` corrigido.
- **O que verifiquei:** `npm run build` sem erros.
