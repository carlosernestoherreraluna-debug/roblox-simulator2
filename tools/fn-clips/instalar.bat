@echo off
REM Instala lo necesario (una sola vez). Requiere Python 3.10+ y ffmpeg.
where ffmpeg >nul 2>nul || (echo Falta ffmpeg. Ejecuta:  winget install Gyan.FFmpeg  y vuelve a abrir esta ventana. & pause & exit /b 1)
python -m venv .venv
call .venv\Scripts\activate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt
echo Listo. Ahora arrastra tus videos a la carpeta "entrada" y ejecuta usar.bat
pause
