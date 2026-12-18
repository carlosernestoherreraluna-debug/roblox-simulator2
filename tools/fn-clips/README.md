# fn-clips

Convierte una grabación de una skin de Fortnite en un **clip en bucle, solo el personaje, sin fondo**.
No toca el juego: solo procesa videos que ya grabaste (OBS, grabador de Windows, etc.).

## Instalar (una vez)
1. Instala Python 3.10+ y ffmpeg (`winget install Gyan.FFmpeg`).
2. Doble clic en `instalar.bat`.

## Usar
1. Graba la skin en el Casillero de Fortnite (10–15 segundos, con el personaje quieto o con su emote).
2. Pon el video en la carpeta `entrada` (el nombre del archivo será el nombre del clip: `po.mp4` → `po`).
3. Doble clic en `usar.bat`.
4. En `clips/` quedan `nombre.mp4` (fondo liso, funciona en iPhone) y `nombre.webm` (transparente), más `index.json`.

La primera vez descarga el modelo de recorte (~180 MB). Tarda ~1 s por cuadro en CPU.

## Qué hace
- Quita el fondo cuadro por cuadro (rembg).
- Arregla partes del personaje que desaparecen por parecerse al color del fondo (`--close` sube el radio si aún se pierde algo).
- Recorta con **la misma ventana en todos los cuadros** para que el personaje no salte.
- Busca solo el mejor punto de bucle (mismas pose y velocidad al inicio y al final) y funde la unión.

## Opciones útiles
`--bg "#0b0826"` color de fondo del MP4 · `--skip 1.5` segundos a saltar al inicio · `--min-loop 2 --max-loop 7` duración del bucle · `--close 24` tapa huecos más grandes · `--width 480` ancho final · `--name po` nombre del clip.
