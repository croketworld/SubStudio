---
title: SubStudio
subtitle: Manual de usuario
lang: es-ES
---

# Qué hace

SubStudio convierte transcripciones copiadas de YouTube en subtítulos `.srt` en inglés y español. Puedes corregirlos, verlos sobre tu vídeo y descargar un script que los añade con FFmpeg.

Funciona en el navegador. Ni tus textos ni tus vídeos salen de tu equipo. No traduce: necesita el texto de cada idioma.

# Descargar

En la página de [descargas](https://github.com/croketworld/SubStudio/releases/latest) hay un archivo para Windows y otro para Linux, los dos de 64 bits (x64). No se instalan.

- **Windows:** extrae `SubStudio-<versión>-win-x64.zip` en una carpeta y abre `SubStudio.exe`.
- **Linux:** extrae el archivo y ejecuta el programa:

```
tar -xzf SubStudio-*-linux-x64.tar.gz
cd SubStudio-*-linux-x64
./SubStudio
```

Se abre tu navegador con SubStudio en `http://127.0.0.1:47810`. Solo se puede entrar desde tu equipo. Deja abierta la ventana de la consola mientras lo usas; para terminar, ciérrala. Si otro programa usa ese puerto, elige otro con `--port 47811`: el proyecto guardado no pasa de un puerto a otro.

Para añadir los subtítulos al vídeo necesitas también [FFmpeg](https://ffmpeg.org/download.html) y, en Linux, [PowerShell](https://learn.microsoft.com/powershell/scripting/install/installing-powershell).

El programa no lleva firma digital, así que Windows puede avisar de que no conoce al editor.

## Usar desde el código

Necesitas [Git](https://git-scm.com/downloads) y [Node.js](https://nodejs.org/) 22.12 o posterior. Abre una consola y escribe:

```
git clone https://github.com/croketworld/SubStudio.git
cd SubStudio
npm install
npm run dev
```

Abre `http://localhost:3000` en el navegador. La consola tiene que seguir abierta mientras lo usas; para terminar, pulsa **Ctrl+C** en ella.

# Hacer unos subtítulos

## 1. Importar los textos

1. En YouTube, abre la transcripción del vídeo y cópiala con sus marcas de tiempo.
2. En SubStudio, pulsa **Importar transcripciones**.
3. Pega el texto en inglés y el texto en español. También puedes elegir archivos `.txt` o `.srt` con **Cargar archivo**, y usar un solo idioma.
4. Escribe el nombre de los archivos y pulsa **Generar subtítulos**.

Una transcripción tiene este aspecto:

```
0:00
Hola a todos
0:04
El tren sale a las 10:30
```

> Al importar otra transcripción se sustituye el trabajo anterior. Descarga antes los `.srt` si los necesitas.

## 2. Revisar y corregir

![Editor de SubStudio](../img/editor-es.png)

- Haz clic en un texto o en un tiempo para cambiarlo.
- La columna **Lectura** avisa de los subtítulos difíciles de leer: demasiado rápidos, largos o cortos. El filtro **Con avisos** muestra solo esos.
- El buscador encuentra textos en los dos idiomas y tiempos, como `13:25`.

En **Ajustes de generación** puedes cambiar:

| Ajuste | Para qué sirve |
| --- | --- |
| División inteligente | Reparte los bloques largos en subtítulos de dos líneas |
| Caracteres por línea | Largo máximo de cada línea |
| Duración máx. por bloque | Tiempo máximo de cada subtítulo |
| Desfase global | Adelanta o retrasa todos los subtítulos a la vez |
| Deshacer ediciones manuales | Vuelve al texto importado |

## 3. Verlos sobre el vídeo

![Vista previa de SubStudio](../img/vista-previa-es.png)

Abre **Vista previa** y pulsa **Cargar vídeo real (.mp4)**, o arrastra el vídeo. Elige español, inglés o los dos idiomas. Sin vídeo, usa una pantalla simulada.

## 4. Descargar

Pulsa **Descargar ambos SRT**. Si quieres copiar el texto o bajar un solo idioma, abre **Archivos SRT**.

# Añadirlos al vídeo

![Generador del script de FFmpeg](../img/ffmpeg-es.png)

1. Abre **PowerShell FFmpeg** y elige **Windows** o **Linux**.
2. Elige el tipo de subtítulos:
   - **Pista incrustada:** rápida y sin perder calidad. Se activa o se quita en el reproductor.
   - **Quemados en vídeo:** se ven siempre, en cualquier aparato. Tarda más.
3. Escribe el nombre de tu vídeo en **Vídeo original** y descarga el script.
4. Pon en la misma carpeta el vídeo, los dos `.srt` y el script.
5. Abre una consola en esa carpeta y escribe:

En Windows:

```
powershell -ExecutionPolicy Bypass -File .\incrustar_subtitulos_win.ps1
```

En Linux:

```
pwsh ./incrustar_subtitulos_linux.ps1
```

Se crea un vídeo nuevo por idioma. El original no cambia.

# Si algo no va bien

| Qué pasa | Qué puedes hacer |
| --- | --- |
| No encuentra marcas de tiempo | Copia la transcripción con sus tiempos, o usa un archivo `.srt`. |
| El vídeo no se ve en la vista previa | Prueba con un MP4 (H.264). El script puede funcionar aunque el navegador no lo reproduzca. |
| Todos los subtítulos van adelantados o retrasados | Cambia **Desfase global**. |
| El script no encuentra FFmpeg | Escribe su ruta en **PowerShell FFmpeg** y descarga otra vez el script. |
| La pista incrustada da error | El formato del vídeo no cabe en un MP4: usa **Quemados en vídeo**. |
| La tele no muestra los subtítulos | Usa **Quemados en vídeo**. |
| Avisa de que no puede guardar el trabajo | Descarga los `.srt` antes de cerrar la página. |
| Es otra cosa | Cuéntalo en [GitHub](https://github.com/croketworld/SubStudio/issues). |

El trabajo se guarda solo en ese navegador, y es un único proyecto.

# Desinstalar

Cierra la consola y borra la carpeta `SubStudio`. Para quitar también el trabajo guardado, borra en el navegador los datos de `127.0.0.1`, o de `localhost` si lo usabas desde el código.
