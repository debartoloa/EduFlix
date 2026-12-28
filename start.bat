@echo off
setlocal
set PORT=8765
set URL=http://localhost:%PORT%

echo ========================================
echo   EduFlix 3D PWA — Server Locale
echo ========================================
echo Avvio server su %URL% ...
echo Premi CTRL+C nella finestra del server per arrestarlo.
echo.

choice /C SN /M "Vuoi aprire automaticamente EduFlix nel browser predefinito"
if errorlevel 2 goto start_server
if errorlevel 1 start "" "%URL%"

:start_server
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server %PORT%
  goto end
)
where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server %PORT%
  goto end
)
echo [ERRORE] Python non trovato nel PATH. Installa Python 3 oppure avvia con npx serve.
pause

:end
endlocal
