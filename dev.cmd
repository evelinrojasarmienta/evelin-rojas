@echo off
setlocal EnableExtensions

rem Agrega Node al PATH solo para esta ventana (no cambia Windows globalmente).
call "%~dp0scripts\node-path.cmd"
if errorlevel 1 exit /b 1

cd /d "%~dp0"
call npm run dev
