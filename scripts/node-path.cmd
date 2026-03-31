@echo off
rem Sin setlocal: asi el PATH se conserva en quien hace "call" (dev.cmd, etc.).

set "NODE_DIR="
if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_DIR=%ProgramFiles%\nodejs"
if not defined NODE_DIR if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE_DIR=%ProgramFiles(x86)%\nodejs"
if not defined NODE_DIR if exist "%LOCALAPPDATA%\Programs\node\node.exe" set "NODE_DIR=%LOCALAPPDATA%\Programs\node"

if not defined NODE_DIR (
  echo.
  echo [ERROR] No se encontro node.exe.
  echo Instala Node.js LTS desde https://nodejs.org y vuelve a intentar.
  echo.
  exit /b 1
)

set "PATH=%NODE_DIR%;%PATH%"
