@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title Exgent Bridge
cd /d "%~dp0"

if not exist "%~dp0logs" mkdir "%~dp0logs" >nul 2>nul
set "LOGFILE=%~dp0logs\start.log"

call :findpy
if defined PY goto :havepy
echo   Python belum ada. Menginstall otomatis, butuh internet...
winget install -e --id Python.Python.3.12 --scope user --accept-source-agreements --accept-package-agreements
call :findpy
if defined PY goto :havepy
echo   ERROR: Install Python dari https://www.python.org/downloads/ lalu jalankan start.bat lagi.
pause
exit /b 1

:havepy
%PY% -c "import websockets" >nul 2>nul
if not errorlevel 1 goto :ready
echo   Menyiapkan komponen, hanya sekali...
%PY% -m pip install --user websockets
if not errorlevel 1 goto :ready
echo   ERROR: Gagal menginstall websockets. Cek koneksi internet.
pause
exit /b 1

:ready
echo.
echo   Configuring MCP servers...
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0setup-config.ps1"
if errorlevel 1 (
    echo.
    echo   ERROR: Could not configure the VS Code MCP connection.
    echo   Check the message above, then run start.bat again.
    echo.
    pause
    exit /b 1
)

if exist "%~dp0start-figcraft.ps1" (
    echo.
    echo   Checking for a manually opened FigCraft control channel...
    powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-figcraft.ps1" -NoLaunch
)

REM Free the bridge port if a previous instance is still listening.
set "OLDPID="
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :17613 ^| findstr LISTENING 2^>nul') do (
    set "OLDPID=%%a"
)
if defined OLDPID (
    echo   Replacing previous bridge ^(pid !OLDPID!^) on port 17613...
    taskkill /F /T /PID !OLDPID! >nul 2>nul
    timeout /t 1 /nobreak >nul
)

echo.
echo   +--------------------------------------------------+
echo   ^| Exgent is now running.                         ^|
echo   ^| Keep this window open while you use the agent.   ^|
echo   ^| Minimise it freely - closing it stops the bridge.^|
echo   +--------------------------------------------------+
echo.

%PY% "%~dp0bridge.py"
set "BRIDGE_EXIT=%errorlevel%"

echo.
if not "%BRIDGE_EXIT%"=="0" (
    echo   Bridge stopped with ERROR code %BRIDGE_EXIT%.
) else (
    echo   Bridge stopped normally.
)
echo   Press any key to close.
pause >nul
exit /b 0

:findpy
set "PY="
py -3 -c "import sys" >nul 2>nul && set "PY=py -3" && exit /b 0
python -c "import sys" >nul 2>nul && set "PY=python" && exit /b 0
if exist "%LOCALAPPDATA%\Programs\Python\Python312\python.exe" set PY="%LOCALAPPDATA%\Programs\Python\Python312\python.exe"
exit /b 0
