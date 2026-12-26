@echo off
setlocal
cd /d "%~dp0" || exit /b 1

set "vite=node_modules\vite\bin\vite.js"
set "runtime=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not exist "%vite%" (
    echo Missing packages. Install Node.js LTS and run npm.cmd ci in this folder.
    goto offline
)
where.exe node.exe >nul 2>&1
if not errorlevel 1 set "runtime=node.exe"
if not "%runtime%"=="node.exe" if not exist "%runtime%" (
    echo Node.js was not found.
    goto offline
)

"%runtime%" "%vite%" --host 127.0.0.1 %*
exit /b %errorlevel%

:offline
echo To study offline, open "%~dp0dist\index.html" in your browser.
pause
exit /b 1
