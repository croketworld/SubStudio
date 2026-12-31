<p align="center">
  <img src="src/assets/images/banner.jpg" alt="SubStudio" width="100%" />
</p>

<h1 align="center">SubStudio</h1>

<p align="center"><b><a href="#es">Español</a> · <a href="#en">English</a></b></p>

---

<a id="es"></a>

## Español

SubStudio convierte transcripciones copiadas de YouTube en subtítulos `.srt` en inglés y español. Puedes corregirlos en una tabla, ver cómo quedan y descargar un script que los añade a tu vídeo con FFmpeg.

Está pensado para quien publica vídeos y tiene la transcripción, pero no un archivo de subtítulos. Funciona en el navegador, también sin conexión: ni tus textos ni tus vídeos salen de tu equipo.

**Manual de usuario en PDF:** [español](docs/SubStudio-manual-es.pdf) · [inglés](docs/SubStudio-manual-en.pdf)

[Capturas](#es-capturas) · [Funciones](#es-funciones) · [Descargar](#es-instalacion) · [Uso](#es-uso) · [Pruebas](#es-pruebas) · [Límites](#es-estado) · [Licencia](#es-licencia)

<a id="es-capturas"></a>

### Capturas

Editor, con los tiempos, los dos idiomas y la velocidad de lectura de cada subtítulo:

![Editor de SubStudio: tabla con tiempos, texto en inglés, texto en español y aviso de velocidad de lectura](docs/img/editor-es.png)

Vista previa sobre tu vídeo:

![Vista previa de SubStudio: un subtítulo sobre un vídeo cargado, con controles de reproducción](docs/img/vista-previa-es.png)

Generador del script para FFmpeg:

![Pestaña PowerShell FFmpeg de SubStudio: rutas de los archivos y script generado](docs/img/ffmpeg-es.png)

<a id="es-funciones"></a>

### Funciones

- **Importa transcripciones y archivos `.srt`.** De un `.srt` conserva los tiempos y los saltos de línea. Puedes usar un idioma o los dos.
- **Limpia el texto de YouTube.** Quita las duraciones habladas («2 minutos y 7 segundos») y separa las marcas de tiempo pegadas a una frase.
- **Reparte los bloques largos** en subtítulos de dos líneas, con 42 caracteres por línea si no lo cambias.
- **Edita textos y tiempos** en los dos idiomas a la vez, con búsqueda y aviso cuando un subtítulo cuesta de leer.
- **Mueve todos los subtítulos** a la vez si van adelantados o retrasados.
- **Los muestra sobre tu vídeo** en español, en inglés o en los dos. Sin vídeo, usa una pantalla simulada.
- **Guarda el trabajo** en tu navegador: si cierras la página, sigues donde estabas.
- **Genera scripts de PowerShell** para Windows y Linux, de dos tipos:
  - Pista incrustada: rápida y sin recodificar. Se activa o desactiva en el reproductor.
  - Subtítulos quemados: siempre visibles. Hay que recodificar el vídeo.
- **Tutorial guiado**, tema claro y oscuro, e interfaz en español y en inglés.

<a id="es-instalacion"></a>

### Descargar

En la página de [descargas](https://github.com/croketworld/SubStudio/releases/latest) hay un archivo para Windows y otro para Linux, los dos de 64 bits (x64). No se instalan.

- **Windows:** extrae `SubStudio-<versión>-win-x64.zip` en una carpeta y abre `SubStudio.exe`.
- **Linux:** extrae el archivo y ejecuta el programa:

```bash
tar -xzf SubStudio-*-linux-x64.tar.gz
cd SubStudio-*-linux-x64
./SubStudio
```

Se abre tu navegador con SubStudio en `http://127.0.0.1:47810`. Solo se puede entrar desde tu equipo. Deja abierta la ventana de la consola mientras lo usas; para terminar, ciérrala. Si otro programa usa ese puerto, elige otro con `--port 47811`: el proyecto guardado no pasa de un puerto a otro.

Para añadir los subtítulos al vídeo necesitas también [FFmpeg](https://ffmpeg.org/download.html) y, en Linux, [PowerShell](https://learn.microsoft.com/powershell/scripting/install/installing-powershell).

El programa no lleva firma digital, así que Windows puede avisar de que no conoce al editor.

### Usar desde el código

Necesitas [Node.js](https://nodejs.org/) 22.12 o posterior.

```bash
git clone https://github.com/croketworld/SubStudio.git
cd SubStudio
npm install
npm run dev
```

Abre `http://localhost:3000`. Para tenerlo en una web propia, ejecuta `npm run build` y sube el contenido de `dist/`: es una página estática y también funciona en una subcarpeta.

<a id="es-uso"></a>

### Uso

1. Abre la transcripción del vídeo en YouTube y cópiala con sus marcas de tiempo.
2. En SubStudio, pulsa **Importar transcripciones** y pega el texto en inglés y el texto en español, o elige los archivos. Ahí mismo puedes poner el nombre que tendrán los archivos.
3. Pulsa **Generar subtítulos** y revisa la tabla. El filtro **Con avisos** muestra los que cuesta leer.
4. En **Vista previa**, carga tu vídeo para comprobar que van a tiempo.
5. Pulsa **Descargar ambos SRT**.
6. Para añadirlos al vídeo, abre **PowerShell FFmpeg**, elige el tipo de subtítulos y descarga el script. Déjalo en la carpeta del vídeo y de los `.srt` y ejecútalo:

```powershell
# Windows
powershell -ExecutionPolicy Bypass -File .\incrustar_subtitulos_win.ps1
```

```bash
# Linux
pwsh ./incrustar_subtitulos_linux.ps1
```

El script crea un vídeo nuevo por idioma y no toca el original. Si FFmpeg no está en la ruta indicada, usa el que encuentre en el sistema.

Una transcripción tiene este aspecto:

```text
0:00
Hola a todos
0:04
El tren sale a las 10:30
```

<a id="es-pruebas"></a>

### Compilar y probar

```bash
npm run lint         # tipos
npm run build        # versión para publicar, en dist/
npm test             # motor de subtítulos
npm run test:script  # scripts con un vídeo real; necesita FFmpeg y PowerShell
npm run test:e2e     # navegador; hay que compilar antes
```

Las pruebas de navegador usan Microsoft Edge. Para otro, pon `chrome`, `chromium`, `firefox` o `webkit` en la variable `SUBSTUDIO_BROWSER`; los tres últimos se instalan con `npx playwright-core install firefox`, por ejemplo.

| Carpeta | Contenido |
| --- | --- |
| `src/utils/srtEngine.ts` | Lectura de transcripciones y SRT, y scripts de FFmpeg |
| `src/components` | Pantallas |
| `src/i18n` | Textos en español e inglés |
| `tests` | Pruebas |
| `arranque`, `arranque.Tests` | Programa que abre la versión descargable y sus pruebas, en .NET 11: `dotnet test arranque.Tests`. Las que abren el navegador solo funcionan con `SUBSTUDIO_REAL=1`, en un equipo desechable; GitHub las pasa en cada cambio |

Está hecho con React, TypeScript, Vite y Tailwind CSS.

<a id="es-estado"></a>

### Límites

Probado en Windows 11 (Windows PowerShell 5.1 y PowerShell 7) y en Ubuntu 24.04, con Edge, Firefox y WebKit, el motor de Safari.

- La vista previa solo reproduce los formatos que admite tu navegador; MP4 con H.264 funciona en casi todos. El script de FFmpeg admite muchos más.
- La pista incrustada copia el vídeo tal cual a un MP4. Si su formato no cabe en un MP4, usa los subtítulos quemados.
- El trabajo se guarda en un solo navegador y es un único proyecto. Importar otra transcripción lo sustituye.
- Los idiomas son inglés y español. SubStudio no traduce: necesita el texto de cada idioma.

<a id="es-licencia"></a>

### Créditos y licencia

Creado por [CroketWorld](https://croket.tech).

[Licencia MIT](LICENSE): puedes usarlo, cambiarlo y venderlo si conservas el aviso de copyright.

Las tipografías Plus Jakarta Sans y JetBrains Mono se distribuyen con la licencia SIL Open Font 1.1. FFmpeg no está incluido y tiene su propia licencia.

---

<a id="en"></a>

## English

SubStudio turns transcripts copied from YouTube into `.srt` subtitles in English and Spanish. You can correct them in a table, see how they will look and download a script that adds them to your video with FFmpeg.

It is for people who publish videos and have the transcript, but not a subtitle file. It runs in the browser, even offline: neither your text nor your videos leave your computer.

**User manual in PDF:** [English](docs/SubStudio-manual-en.pdf) · [Spanish](docs/SubStudio-manual-es.pdf)

[Screenshots](#en-screenshots) · [Features](#en-features) · [Download](#en-installation) · [Usage](#en-usage) · [Testing](#en-testing) · [Limitations](#en-status) · [Licence](#en-licence)

<a id="en-screenshots"></a>

### Screenshots

The editor, with the timings, both languages and the reading speed of each subtitle:

![SubStudio editor: a table with timings, English text, Spanish text and a reading speed warning](docs/img/editor-en.png)

Preview over your video:

![SubStudio preview: a subtitle over a loaded video, with playback controls](docs/img/vista-previa-en.png)

FFmpeg script generator:

![SubStudio's PowerShell FFmpeg tab: file paths and the generated script](docs/img/ffmpeg-en.png)

<a id="en-features"></a>

### Features

- **Imports transcripts and `.srt` files.** The timings and line breaks of an `.srt` are kept. You can use one language or both.
- **Cleans up YouTube text.** It removes spoken durations ("2 minutes and 7 seconds") and separates timestamps stuck to a sentence.
- **Splits long blocks** into two-line subtitles, with 42 characters per line unless you change it.
- **Edits text and timings** in both languages side by side, with search and a warning when a subtitle is hard to read.
- **Shifts every subtitle** at once if they are early or late.
- **Shows them over your video** in Spanish, English or both. Without a video, it uses a simulated screen.
- **Saves your work** in your browser: if you close the page, you carry on where you left off.
- **Generates PowerShell scripts** for Windows and Linux, of two kinds:
  - Embedded track: fast, with no re-encoding. Viewers can turn it on or off in the player.
  - Burned-in subtitles: always visible. The video has to be re-encoded.
- **Guided tutorial**, light and dark themes, and an interface in Spanish and English.

<a id="en-installation"></a>

### Download

The [downloads](https://github.com/croketworld/SubStudio/releases/latest) page has one file for Windows and one for Linux, both 64-bit (x64). There is nothing to install.

- **Windows:** extract `SubStudio-<version>-win-x64.zip` to a folder and open `SubStudio.exe`.
- **Linux:** extract the file and run the program:

```bash
tar -xzf SubStudio-*-linux-x64.tar.gz
cd SubStudio-*-linux-x64
./SubStudio
```

Your browser opens with SubStudio at `http://127.0.0.1:47810`. It can only be reached from your computer. Keep the console window open while you use it; to finish, close it. If another program uses that port, choose another one with `--port 47811`: the saved project does not move from one port to another.

To add the subtitles to the video you also need [FFmpeg](https://ffmpeg.org/download.html) and, on Linux, [PowerShell](https://learn.microsoft.com/powershell/scripting/install/installing-powershell).

The program is not digitally signed, so Windows may warn that it does not know the publisher.

### Use from the source code

You need [Node.js](https://nodejs.org/) 22.12 or later.

```bash
git clone https://github.com/croketworld/SubStudio.git
cd SubStudio
npm install
npm run dev
```

Open `http://localhost:3000`. To host it on your own website, run `npm run build` and upload the contents of `dist/`: it is a static page and also works in a subfolder.

<a id="en-usage"></a>

### Usage

1. Open the video's transcript on YouTube and copy it with its timestamps.
2. In SubStudio, press **Import transcripts** and paste the English text and the Spanish text, or choose the files. You can also set the name the files will have.
3. Press **Generate subtitles** and review the table. The **With alerts** filter shows the ones that are hard to read.
4. In **Preview**, load your video to check that they are in time.
5. Press **Download both SRTs**.
6. To add them to the video, open **PowerShell FFmpeg**, choose the kind of subtitles and download the script. Put it in the folder with the video and the `.srt` files, and run it:

```powershell
# Windows
powershell -ExecutionPolicy Bypass -File .\embed_subtitles_win.ps1
```

```bash
# Linux
pwsh ./embed_subtitles_linux.ps1
```

The script creates a new video for each language and leaves the original untouched. If FFmpeg is not at the given path, it uses the one it finds on the system.

A transcript looks like this:

```text
0:00
Hello everyone
0:04
The train leaves at 10:30
```

<a id="en-testing"></a>

### Building and testing

```bash
npm run lint         # types
npm run build        # production version, in dist/
npm test             # subtitle engine
npm run test:script  # scripts with a real video; needs FFmpeg and PowerShell
npm run test:e2e     # browser; build first
```

The browser tests use Microsoft Edge. For another one, set the `SUBSTUDIO_BROWSER` variable to `chrome`, `chromium`, `firefox` or `webkit`; the last three are installed with, for example, `npx playwright-core install firefox`.

| Folder | Contents |
| --- | --- |
| `src/utils/srtEngine.ts` | Transcript and SRT parsing, and FFmpeg scripts |
| `src/components` | Screens |
| `src/i18n` | Spanish and English text |
| `tests` | Tests |
| `arranque`, `arranque.Tests` | Program that opens the downloadable version and its tests, in .NET 11: `dotnet test arranque.Tests`. Those that open the browser only work with `SUBSTUDIO_REAL=1`, on a machine that you can throw away; GitHub runs them in every change |

Built with React, TypeScript, Vite and Tailwind CSS.

<a id="en-status"></a>

### Limitations

Tested on Windows 11 (Windows PowerShell 5.1 and PowerShell 7) and Ubuntu 24.04, with Edge, Firefox and WebKit, the Safari engine.

- The preview only plays the formats your browser supports; MP4 with H.264 works in nearly all of them. The FFmpeg script accepts many more.
- The embedded track copies the video as it is into an MP4. If its format does not fit in an MP4, use burned-in subtitles.
- Your work is saved in one browser, as a single project. Importing another transcript replaces it.
- The languages are English and Spanish. SubStudio does not translate: it needs the text in each language.

<a id="en-licence"></a>

### Credits and licence

Created by [CroketWorld](https://croket.tech).

[MIT licence](LICENSE): you may use, change and sell it as long as you keep the copyright notice.

The Plus Jakarta Sans and JetBrains Mono fonts are distributed under the SIL Open Font Licence 1.1. FFmpeg is not included and has its own licence.
