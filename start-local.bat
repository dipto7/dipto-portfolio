@echo off
REM Double-click this file to run the website on your computer.
REM Keep this window open while you work. Close it to stop the site.
cd /d "%~dp0"
if not exist node_modules (
  echo Installing packages for the first time...
  call npm install
)
start "" http://localhost:4321
call npm run dev
pause
