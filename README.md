# Meu Preparatório

Plataforma web de organização dos estudos para as trilhas PMPA, PMTO e PMSP.

## Acesso

O site é publicado pelo GitHub Pages a partir da branch `main`. Cada atualização enviada à branch dispara a publicação automática.

## O que existe nesta versão

- Painel inicial e navegação por trilha.
- Organização de disciplinas e aulas.
- Biblioteca de legislação com cadastro de fontes e histórico; catálogo inicial inclui referências oficiais nacionais e estaduais para PMPA, PMTO e PMSP, com alertas explícitos quando a consolidação precisa ser conferida.
- Banco inicial ampliado com 28 questões autorais de prática, filtros, simulados e caderno de erros. As questões autorais são identificadas na interface e não são apresentadas como questões oficiais.
- Flashcards e planejamento de estudos.
- Painel de desempenho e área administrativa.
- Tutor IA com interface conectada a geração estruturada de aulas, questões e flashcards; backend Node.js incluído em `backend/` com endpoints de conversa, geração de materiais e plano de estudos.
- Manifesto e service worker para recursos de instalação e uso offline básico.
- Exportação e importação de backup local.

## Limitações importantes desta versão

- Os dados são armazenados no navegador do aparelho. Limpar os dados do navegador pode apagá-los; exporte backups regularmente.
- Ainda não há contas de usuário, banco de dados remoto nem sincronização automática entre aparelhos.
- O backend do Tutor IA está incluído no repositório, mas ainda precisa ser publicado em um serviço Node.js e receber uma chave de provedor por variável secreta no painel de hospedagem. Até essa configuração, o site continua no modo local. Consulte `backend/README.md` e nunca coloque a chave no site ou no Git.
- As 28 questões iniciais são autorais e servem para prática geral. Elas não substituem um banco amplo, revisado e alinhado ao edital vigente; confira sempre o conteúdo programático e as fontes oficiais.
- As trilhas e referências de edital precisam ser conferidas novamente quando houver publicação ou retificação oficial. A presença de uma disciplina não significa que ela esteja confirmada para todo edital futuro.
- O catálogo inicial é uma lista de fontes para conferência, não uma afirmação de que todas as normas serão cobradas. A Lei nº 616/1974 de SP está marcada como atualização pendente porque a página localizada apresenta atualização antiga; não usar como texto consolidado. Para cada concurso, conferir o edital e a redação vigente nas fontes oficiais.

## Backend do Tutor IA\n\nA pasta `backend/` contém o servidor Node.js e os endpoints `/api/tutor`, `/api/lesson`, `/api/materials` e `/api/study-plan`. As aulas, questões e flashcards gerados são salvos como rascunhos locais e precisam de revisão. O backend não cria contas nem sincroniza dados entre aparelhos.\n\n## Desenvolvimento e validação

O script `scripts/build-static.sh` prepara a pasta `dist/` usada pelo GitHub Pages e executa `scripts/check-app.py`.

A validação verifica arquivos essenciais, seções principais, trilhas, manifesto PWA e sintaxe do JavaScript embutido. Ela não substitui testes funcionais em aparelhos e navegadores reais.

## Segurança e privacidade

Não coloque senhas, chaves de API ou dados pessoais nos arquivos públicos do repositório. Chaves de serviços externos devem ficar no backend, em variáveis de ambiente protegidas.
