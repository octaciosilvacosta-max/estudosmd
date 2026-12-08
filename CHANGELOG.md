# Novidades do EstudosMD

Cada versão publicada tem instaladores na página de [Releases](https://github.com/octaciosilvacosta-max/estudosmd/releases).

## [1.4.0] - 2026-12-08

Modo Galáxias do grafo renovado.

- **Planetas variados:** cada nota é um planeta de um entre 8 tipos (rochoso, gasoso, gelo, lava, oceano, desértico, tóxico e anelado), sempre o mesmo para a mesma nota. Aproxime para ver os detalhes.
- **Uma galáxia diferente por pasta:** 10 formatos (espiral, espiral barrada, elíptica, lenticular, nebulosa, irregular, anel, cata-vento, aglomerado e redemoinho), sem repetir até 10 pastas.
- **Naves entre as notas:** cada link vira uma rota com uma nave indo e voltando; entre pastas diferentes passam cargueiros, e no Modo União passam comboios.
- Desenho do grafo mais leve, para rodar melhor no tablet e no celular.

## [1.3.0] - 2026-12-08

Sincronização entre aparelhos e o grafo novo. A 1.2.0 não chegou a ser publicada; tudo dela está aqui.

- **Sincronizar pelo GitHub:** botão ☁ Sincronizar na barra da esquerda. As notas, os flashcards e o histórico de versões ficam num repositório privado seu, e todos os aparelhos ficam iguais: ao abrir, ao sair do app, depois de editar e a cada 3 minutos.
- A sincronização junta as mudanças nota por nota. Se dois aparelhos editarem a mesma nota, vale a edição mais recente e a outra fica nas versões da nota como "Outro aparelho". Notas excluídas somem em todos os aparelhos.
- Grafo com três modos: Cérebro 3D, Galáxias e Clássico (detalhes na 1.2.0 abaixo).
- APK Android corrigido para o Android 11 ou mais novo.

## [1.2.0] - 2026-12-08 (não publicada)

Grafo novo, com três modos de visualização.

- **Cérebro 3D:** notas como neurônios brilhantes, coloridos por matéria, dentro de uma nuvem em forma de cérebro. Arraste para girar, use a roda para zoom. Botões Girar, Neurogênese (as notas surgem uma a uma), Disparar (impulsos percorrem as ligações) e Rótulos.
- **Galáxias:** cada matéria é uma galáxia (espiral, elíptica, irregular…) com as notas em órbita como planetas. Ligações entre matérias aparecem como uniões com setas; o Modo União agrupa e conta essas ligações.
- **Clássico:** o grafo simples de antes.
- Legenda com o total de notas por matéria (clique para esconder uma), busca que leva até a nota e duplo clique para enquadrar tudo.
- Corrige o APK Android da 1.1.0, que não instalava no Android 11 ou mais novo.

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
