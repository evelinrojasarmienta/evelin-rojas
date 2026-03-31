@echo off
setlocal EnableExtensions

call "%~dp0scripts\node-path.cmd"
if errorlevel 1 exit /b 1

cd /d "%~dp0"
call npm run build
