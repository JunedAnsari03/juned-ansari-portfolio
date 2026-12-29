@echo off
cd /d "%~dp0"
echo Starting Juned Ansari Portfolio Server on http://localhost:3000 ...
start "" "http://localhost:3000"
node server.js
pause
