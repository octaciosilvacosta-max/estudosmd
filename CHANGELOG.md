# Novidades do EstudosMD

Cada versão publicada tem instaladores na página de [Releases](https://github.com/octaciosilvacosta-max/estudosmd/releases).

## [1.1.0] - 2026-12-08

Visual novo no estilo "segundo cérebro", com notas ligadas entre si.

- Tema escuro por padrão, barra de ícones à esquerda e matérias como pastas (arraste notas entre elas).
- Links entre notas com `[[Nota]]`, `[[Nota|texto]]` e `[[Nota#Seção]]`, com sugestões ao digitar `[[`. Clicar num link para uma nota inexistente cria a nota.
- Renomear uma nota atualiza os links nas outras.
- Painel da direita com backlinks, menções sem link, estrutura dos títulos e todas as #tags.
- Prévia da nota ao passar o mouse sobre um link.
- Visão em grafo das notas, com tags e filtro.
- Paleta de comandos (Ctrl+P) e troca rápida de notas (Ctrl+O). Ctrl+E alterna leitura/edição.
- Caixas de destaque (callouts): `> [!tip] Título`, recolhíveis com `[!note]-`.
- Ícone novo e APK Android assinado com a chave definitiva.

## [1.0.1] - 2026-12-08

- Corrige a compilação do app Android (o Capacitor 9 exige Node 24). Primeira versão com instaladores para todos os sistemas.
- Todos os recursos estão listados no [CHANGELOG](https://github.com/octaciosilvacosta-max/estudosmd/blob/main/CHANGELOG.md).

## [1.0.0] - 2026-12-08

Primeira versão.

- Anotações em Markdown com prévia ao vivo, organizadas por matéria, e busca (Ctrl+K).
- Flashcards com repetição espaçada: basta escrever `Pergunta :: Resposta`.
- Pomodoro, tema escuro e página de progresso com sequência de dias e mapa de atividade.
- Histórico de versões de cada anotação: comparar, nomear e restaurar (Ctrl+S salva uma versão).
- Importar/exportar `.md` e backup completo em JSON.
- Instaladores para Windows (`.exe` e versão portátil), Linux (`.AppImage` e `.deb`) e Android (`.apk`), além do app web instalável.
