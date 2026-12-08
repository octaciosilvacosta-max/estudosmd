@echo off
chcp 65001 >nul
title EstudosMD - instalar
cd /d "%~dp0"
echo.
echo  EstudosMD - instalacao no Windows
echo  ----------------------------------
echo  1. O navegador vai abrir o EstudosMD.
echo  2. Clique no botao verde "Instalar" no topo do app
echo     (ou no icone de instalar na barra de endereco do Edge/Chrome).
echo  3. Depois de instalado, pode fechar esta janela: o app funciona sozinho, offline.
echo.
where python >nul 2>nul
if errorlevel 1 (
  echo  ERRO: Python nao encontrado. Instale em https://www.python.org/downloads/
  pause
  exit /b 1
)
start "" http://localhost:8790/
python -m http.server 8790 --bind 127.0.0.1
