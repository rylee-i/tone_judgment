@echo off
setlocal
cd /d "%~dp0"
title Tone Judgment (PsychoPy)
echo ============================================
echo   Tone Judgment Task  -  PsychoPy local run
echo ============================================
echo.
echo   Starting Python... (first launch can take
echo   10-30 seconds while PsychoPy loads)
echo   A dialog will appear asking for participant.
echo.
set "PY=D:\PsychoPy\python.exe"
if not exist "%PY%" (
  echo [ERROR] Not found: %PY%
  echo Please edit this .bat and set the correct Python path.
  echo.
  pause
  exit /b 1
)
"%PY%" "%~dp0tone_judgment.py" %*
set "RC=%ERRORLEVEL%"
echo.
echo --------------------------------------------
echo   Finished. Exit code = %RC%
echo --------------------------------------------
echo.
pause