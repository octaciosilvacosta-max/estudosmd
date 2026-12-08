#!/usr/bin/env sh
# EstudosMD - instalação no Linux
# Abre o app no navegador; clique em "Instalar" no topo do app (Chrome, Chromium, Edge ou Brave).
# Depois de instalado, pode encerrar este script com Ctrl+C: o app funciona offline.
cd "$(dirname "$0")" || exit 1
command -v python3 >/dev/null 2>&1 || { echo "Python 3 não encontrado. Instale com: sudo apt install python3"; exit 1; }
URL="http://localhost:8790/"
( sleep 1; xdg-open "$URL" >/dev/null 2>&1 || echo "Abra no navegador: $URL" ) &
echo "Servindo o EstudosMD em $URL (Ctrl+C para sair)"
python3 -m http.server 8790 --bind 127.0.0.1
