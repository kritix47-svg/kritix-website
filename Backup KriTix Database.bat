@echo off
setlocal
cd /d "%~dp0"
if not exist "data\kritix.db" (
  echo KriTix database not found at data\kritix.db
  pause
  exit /b 1
)
if not exist "data\backups" mkdir "data\backups"
for /f "tokens=1-4 delims=/ " %%a in ("%date%") do set DATESTAMP=%%d-%%b-%%c
for /f "tokens=1-3 delims=:., " %%a in ("%time%") do set TIMESTAMP=%%a%%b%%c
set TIMESTAMP=%TIMESTAMP: =0%
set BACKUP_FILE=data\backups\kritix-%DATESTAMP%-%TIMESTAMP%.db
copy "data\kritix.db" "%BACKUP_FILE%" >nul
if errorlevel 1 (
  echo Backup failed.
  pause
  exit /b 1
)
echo Backup created: %BACKUP_FILE%
pause
