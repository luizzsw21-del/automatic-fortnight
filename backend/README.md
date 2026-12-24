# Backend do Tutor IA — Meu Preparatório

Este serviço fornece a API segura usada pelo site. A chave do provedor fica somente no servidor, nunca no HTML, no navegador ou no Git.

## Recursos
- `GET /health`: verificação de disponibilidade.
- `POST /api/tutor`: conversa contextual com o tutor.
- `POST /api/materials`: rascunhos de questões ou flashcards.
- `POST /api/lesson`: geração de aula estruturada.
- `POST /api/study-plan`: plano de estudo em formato estruturado.

## Configuração
Requer Node.js 20 ou superior e um provedor compatível com a API Chat Completions.
1. Publique esta pasta em um serviço de hospedagem de backend Node.js.
2. Configure as variáveis do arquivo `.env.example` no painel de segredos do serviço. Não envie chaves pelo chat nem faça commit delas.
3. Defina `ALLOWED_ORIGINS` com o endereço HTTPS exato do site publicado.
4. Configure `OPENAI_API_KEY`, `OPENAI_MODEL` e, se necessário, `OPENAI_BASE_URL`.
5. Inicie com `npm start` e teste `/health`.
6. Copie a URL HTTPS do serviço para Administração > Conexão do tutor IA no site e use “Testar conexão”.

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
