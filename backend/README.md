# Backend do Tutor IA — Meu Preparatório

Este serviço fornece a API segura usada pelo site. A chave do provedor fica somente no servidor, nunca no HTML, no navegador ou no Git.

## Recursos
- `GET /health`: verificação de disponibilidade.
- `POST /api/tutor`: conversa com a IA usando biblioteca interna e pesquisa externa opcional.
- Pesquisa web via Tavily: até 8 resultados por solicitação, com links exibidos nos materiais; a cobertura depende do índice público do buscador e não inclui toda a internet.
- `POST /api/materials`: rascunhos de questões ou flashcards.
- `POST /api/lesson`: geração de aula estruturada.
- `POST /api/summary`: geração de resumo abrangente com tópicos, exemplos, pontos-chave e questões de revisão.
- `POST /api/study-plan`: plano de estudo em formato estruturado.

## Configuração
Requer Node.js 20 ou superior e um provedor compatível com a API Chat Completions.
1. Publique esta pasta em um serviço de hospedagem de backend Node.js.
2. Configure as variáveis do arquivo `.env.example` no painel de segredos do serviço. Não envie chaves pelo chat nem faça commit delas.
3. Defina `ALLOWED_ORIGINS` com o endereço HTTPS exato do site publicado.
4. Configure `OPENAI_API_KEY`, `OPENAI_MODEL` e, se necessário, `OPENAI_BASE_URL`.
5. Para pesquisa na internet, configure também `TAVILY_API_KEY` como segredo no serviço de hospedagem. Sem essa chave, o tutor continua usando a biblioteca interna e o conhecimento geral do modelo, mas não faz busca ao vivo.
6. O endpoint `/health` informa `webSearchConfigured: true/false`, sem revelar a chave.
7. Inicie com `npm start` e teste `/health`.
8. Copie a URL HTTPS do serviço para Administração > Conexão do tutor IA no site e use “Testar conexão”.

## Publicação guiada no Render

O repositório inclui `render.yaml` para preparar o serviço Node no Render:
1. Entre no Render usando a conta GitHub autorizada pelo responsável pela conta, se necessário.
2. Escolha criar um **Blueprint** e conecte este repositório.
3. Confira o serviço `meu-preparatorio-tutor` detectado pelo arquivo `render.yaml`.
4. Configure `OPENAI_API_KEY` e `TAVILY_API_KEY` diretamente nos campos secretos do Render. Nunca coloque as chaves no GitHub, no site ou nesta conversa.
5. Aguarde a publicação e copie a URL HTTPS atribuída ao serviço.
6. No site, abra Administração > Conexão do tutor IA, cole a URL, salve e teste.

O plano gratuito do provedor de hospedagem pode suspender o serviço após inatividade e ter limites de uso. A API do modelo de IA é um serviço separado e pode exigir cobrança ou ter cotas próprias. Verifique os termos e custos antes de ativar. Não há cobrança automática criada por este repositório.

O endpoint `/health` informa `aiConfigured` e `webSearchConfigured` como true/false, sem revelar segredos. A geração depende de OPENAI_API_KEY; a pesquisa ao vivo depende de TAVILY_API_KEY.

## Segurança e limites
- Limite de corpo, validação básica, CORS por origem e limitação simples por IP.
- Chave de IA somente em variável de ambiente do servidor.
- Materiais gerados são rascunhos e exigem revisão humana antes de publicação.
- O limite por IP é em memória e reinicia quando o serviço reinicia; para uso público real, adicione rate limiting persistente, autenticação, monitoramento e controles de custo.
- Não há banco de dados nem contas de usuário neste backend. O site continua salvando os dados no navegador do aparelho.
- A IA pode errar. Confira legislação, edital e materiais nas fontes oficiais.

## Teste local
```bash
npm start
```
Acesse `http://localhost:8787/health`. Para desenvolvimento local, configure `ALLOWED_ORIGINS` incluindo a origem local do site.


### Tutor pedagógico, resumos e questões por banca

O tutor responde a pedidos de assunto (por exemplo, Morfologia) como aulas progressivas e completas. A rota `POST /api/summary` cria resumos estruturados e abrangentes. O gerador de questões e os demais materiais preservam links das fontes consultadas quando disponíveis. O site guarda aulas, questões, flashcards e resumos no armazenamento local do navegador; exporte backups regularmente e use o mesmo aparelho/navegador para manter os dados. O gerador de questões pesquisa edital e provas públicas para identificar a banca e o formato do concurso selecionado, sem presumir que concursos diferentes usam a mesma organizadora. As questões são inéditas, inspiradas no padrão geral de cobrança, sem copiar enunciados protegidos. Se a banca ou o formato não puderem ser confirmados por fontes, o material deve informar essa limitação. O gerador de flashcards amplia a cobertura conceitual e preserva links de fontes externas quando disponíveis.
