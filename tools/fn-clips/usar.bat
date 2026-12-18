@echo off
REM Procesa todos los videos de la carpeta "entrada" y deja los clips en "clips".
if not exist entrada mkdir entrada
call .venv\Scripts\activate.bat
python fnclips.py entrada --out clips %*
echo Terminado. Los clips estan en la carpeta "clips".
pause
