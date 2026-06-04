@echo off
title KriTix Website - Local Preview
cd /d "%~dp0"

set HOST=127.0.0.1
set PORT=4748

echo Starting KriTix Website on http://127.0.0.1:4748
echo.
echo Keep this window open while viewing the website.
echo Close this window to stop the local website.
echo.

start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:4748/index.html#home'"
node server.js

echo.
echo Website stopped.
pause
