@echo off
chcp 65001 >nul
echo.
echo  ===============================
echo   Faiz-e-Raza : update lists
echo  ===============================
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-lists.ps1"
echo.
echo  Ab "site" folder ko Netlify ke Deploys par drag karein.
echo.
pause
