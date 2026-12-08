# EstudosMD

Caderno de estudos em Markdown com flashcards, pomodoro e histórico de versões. Funciona **offline**.

- 🌐 **Usar no navegador:** https://octaciosilvacosta-max.github.io/estudosmd/
- ⬇ **Baixar instaladores:** [Releases](https://github.com/octaciosilvacosta-max/estudosmd/releases/latest)
- 📜 **Novidades de cada versão:** [CHANGELOG.md](CHANGELOG.md)

> ⚠️ **Suas anotações ficam no aparelho e no app onde foram escritas.** O navegador, o app de computador e o app de celular guardam cada um as suas. Para levar de um para outro, use **💾 Backup** num e **♻ Restaurar** no outro.

---

## Instalar

### 🪟 Windows
Baixe da [última versão](https://github.com/octaciosilvacosta-max/estudosmd/releases/latest):
- **`EstudosMD-X.Y.Z-win-x64.exe`**: instalador. Cria atalhos no Menu Iniciar e na Área de Trabalho, e associa os arquivos `.md`.
- **`EstudosMD-X.Y.Z-portatil.exe`**: roda sem instalar, por exemplo de um pendrive.

> O Windows pode mostrar "O Windows protegeu o computador", porque o instalador não tem certificado pago. Clique em **Mais informações → Executar assim mesmo**.

### 🐧 Linux
- **`.AppImage`** (qualquer distribuição): `chmod +x EstudosMD-*.AppImage && ./EstudosMD-*.AppImage`
- **`.deb`** (Ubuntu, Debian, Mint): `sudo apt install ./EstudosMD-*.deb`

### 🤖 Android
1. Baixe o **`.apk`** no celular.
2. Abra o arquivo e permita **"instalar apps desta fonte"** quando o Android pedir.
3. Para salvar backup ou exportar `.md` no celular, o app abre o menu **Compartilhar**: escolha Drive, Arquivos etc.

### 🌐 Sem baixar nada
Abra o [endereço do app](https://octaciosilvacosta-max.github.io/estudosmd/) no Chrome ou no Edge (computador ou celular) e clique em **⬇ Instalar** no topo.

---

## Versões

As versões seguem o formato `MAIOR.MENOR.CORREÇÃO`, por exemplo 1.2.3. A versão em uso aparece no fim da aba **📊 Progresso**.

Para lançar uma versão nova (precisa do [Node.js](https://nodejs.org)):

```sh
npm run versao -- minor   # ou patch, major, ou um número como 1.4.0
# escreva as novidades no CHANGELOG.md
git commit -am "v1.1.0"
git tag v1.1.0
git push && git push --tags
```

Ao receber a tag, o GitHub Actions compila os instaladores de Windows, Linux e Android e cria a Release. Leva cerca de 10 minutos. O site no GitHub Pages também se atualiza, e quem usa a versão web recebe a nova na próxima vez que abrir com internet.

### Desenvolvimento

| Comando | O que faz |
|---|---|
| `npm install` | instala as ferramentas |
| `npm start` | abre o app de computador |
| `npm run dist:win` | gera o instalador do Windows em `dist/` |
| `npm run dist:linux` | gera AppImage e .deb (rodar no Linux) |
| `npm run android` | prepara o projeto Android (precisa do Android Studio) |

Os scripts `instalar-windows.bat` e `instalar-linux.sh` instalam a versão web a partir desta pasta, sem internet (precisam do Python).
