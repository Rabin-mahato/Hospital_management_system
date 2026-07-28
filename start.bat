@echo off
REM Launch backend and frontend in separate terminal windows.
set ROOT=%~dp0

cd /d "%ROOT%server"
start "Hospital Backend" cmd /k "echo Starting backend... && npm install && npm run dev"

cd /d "%ROOT%client"
start "Hospital Frontend" cmd /k "echo Starting frontend... && npm install && npm run dev"

echo Launched backend and frontend windows.
echo If npm is not found, install Node.js and make sure npm is on your PATH.
pause
