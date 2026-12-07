@echo off
echo.
echo  ===============================
echo   Faiz-e-Raza : update lists
echo  ===============================
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-lists.ps1"
echo.
echo  Ab sirf "site" folder ko Netlify ke Deploys par drag karein.
echo  Phir check.html kholein: gosha-e-duroodsharif.netlify.app/check.html
echo.
pause
