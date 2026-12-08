# EstudosMD — como instalar

O EstudosMD é um **app web instalável** (PWA). Instalado, ele ganha ícone próprio, abre em janela própria e funciona **sem internet**. O mesmo código serve para Windows, Linux e Android.

> ⚠️ **Antes de instalar:** se você já usou o EstudosMD abrindo o `index.html` direto, suas anotações estão guardadas naquele endereço. Clique em **💾 Backup** antes e, depois de instalar, use **♻ Restaurar** no app instalado.

---

## 🪟 Windows

1. Dê dois cliques em **`instalar-windows.bat`** (precisa do [Python](https://www.python.org/downloads/)).
2. O Edge ou o Chrome abre o app. Clique no botão verde **⬇ Instalar** no topo, ou no ícone de instalar da barra de endereço.
3. Pronto: o EstudosMD aparece no **Menu Iniciar** e pode ser fixado na barra de tarefas. Já pode fechar a janela preta.

Extra: com o app instalado, clique com o botão direito em um arquivo `.md` e escolha **Abrir com → EstudosMD**.

## 🐧 Linux

1. No terminal, dentro da pasta: `sh instalar-linux.sh`
2. No Chrome, Chromium, Edge ou Brave, clique em **⬇ Instalar**.
3. O app aparece no menu de aplicativos. Pode encerrar o script com `Ctrl+C`.

> No Firefox, o app funciona normalmente, mas o Firefox não instala apps assim.

## 🤖 Android

O Android só instala apps de um endereço **https**, então o app precisa estar publicado na internet. É de graça, por exemplo no **GitHub Pages** (veja abaixo).

1. No celular, abra o endereço do app no **Chrome**.
2. Toque em **⬇ Instalar** no topo do app, ou em **⋮ → Instalar app / Adicionar à tela inicial**.
3. O ícone aparece na tela inicial e o app funciona offline.

### Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta.
2. Em **Settings → Pages**, escolha *Deploy from a branch* → `main` → `/ (root)`.
3. Em 1 ou 2 minutos, o app fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

Esse endereço também serve para instalar no Windows e no Linux, sem precisar de Python.

---

## Bom saber

- **As anotações ficam no aparelho.** Cada aparelho tem as suas. Para passar de um para outro, use **💾 Backup** num e **♻ Restaurar** no outro.
- **Atualizações:** quando você mudar o app, aumente o número em `sw.js` (`estudosmd-v1` → `estudosmd-v2`). Assim os aparelhos baixam a versão nova na próxima vez que abrirem com internet.
- **Atalhos do ícone:** clique com o botão direito no ícone (ou segure, no Android) para *Revisar flashcards* ou *Nova anotação*.
