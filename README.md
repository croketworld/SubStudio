<p align="center">
  <img src="./public/brand/SubStudioBanner.jpg" alt="SubStudio Banner" width="100%" />
</p>

# SubStudio — Generador SRT y FFmpeg / SRT & FFmpeg Generator

[Español (es-ES)](#español-es-es) · [English (en-GB)](#english-en-gb)

---

## Español (es-ES)

**SubStudio** es una herramienta web bilingüe (`es-ES` / `en-GB`) diseñada para convertir transcripciones copiadas de YouTube (en inglés y traducidas al español) en archivos de subtítulos **`.srt`** perfectamente sincronizados, revisables en línea y listos para incrustar en archivos `.mp4` mediante **FFmpeg en PowerShell**.

<p align="center">
  <img src="./public/brand/SubStudioWelcome.jpg" alt="Flujo de trabajo de SubStudio" width="100%" />
</p>

### Características principales

- **Conversión automática desde YouTube a SubRip (`.srt`):** limpia líneas habladas de duración (`2 minutos y 7 segundos`), repara marcas de tiempo pegadas accidentalmente al final de una frase tras traducir y calcula duraciones naturales sin solapamientos.
- **División inteligente en 2 líneas:** reparte bloques largos en subtítulos legibles (por defecto 42 caracteres por línea) priorizando pausas naturales y signos de puntuación.
- **Adaptación a español de España (`es-ES`) y corrección ASR:** incluye una opción activable para pulir errores frecuentes de la transcripción automática y adaptar modismos al español peninsular.
- **Editor bilingüe sincronizado:** edición directa en tabla de textos y marcas de tiempo (`HH:MM:SS,mmm`), búsqueda instantánea y control de velocidad de lectura (caracteres por segundo).
- **Vista previa 16:9:** simulador de reproducción con línea de tiempo, velocidad (`1x`, `2x`, `4x`) y modo inglés, español o doble idioma.
- **Generador de comandos PowerShell para FFmpeg (Windows y Linux):** crea automáticamente scripts `.ps1` listos para Windows (`CRLF`, `C:\Program Files\ffmpeg\bin\ffmpeg.exe`) y Linux (`LF`, `#!/usr/bin/env pwsh`, `/usr/bin/ffmpeg`) en dos modos:
  - **Pista incrustada (`mov_text`):** instantáneo y sin recodificar vídeo ni audio (`-c:v copy -c:a copy`).
  - **Subtítulos quemados (`subtitles` / hardsub):** siempre visibles en cualquier televisor o reproductor, con control de tamaño de fuente (`Arial` en Windows, `DejaVu Sans` en Linux).
- **Interfaz 100 % bilingüe (`es-ES` y `en-GB`):** cambia de idioma al instante desde la barra lateral con persistencia en navegador.
- **Kit de identidad visual incluido:** las 6 piezas gráficas de la aplicación están integradas y listas para descargar desde la pestaña **Identidad**.

### Requisitos previos

- [Node.js](https://nodejs.org/) 20 o superior
- [FFmpeg](https://ffmpeg.org/download.html) y [PowerShell (`pwsh`)](https://learn.microsoft.com/powershell/scripting/install/installing-powershell):
  - **Windows:** por ejemplo `C:\Program Files\ffmpeg\bin\ffmpeg.exe`
  - **Linux:** `/usr/bin/ffmpeg` (`sudo apt install ffmpeg`) y `pwsh`

### Instalación y uso local

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd <carpeta-del-proyecto>

# 2. Instalar dependencias
npm install

# 3. Iniciar en modo desarrollo (puerto 3000)
npm run dev

# 4. Compilar para producción
npm run build
```

### Ejemplo de flujo con PowerShell y FFmpeg (Windows y Linux)

Coloca tu vídeo original (por ejemplo `38.03.mp4`) y los dos archivos `.srt` descargados (`38.03.en.srt` y `38.03.es-ES.srt`) en la misma carpeta y ejecuta el script `.ps1`:

```powershell
# Windows: $ffmpeg = "C:\Program Files\ffmpeg\bin\ffmpeg.exe"
# Linux:   $ffmpeg = "/usr/bin/ffmpeg"
$ffmpeg = "/usr/bin/ffmpeg"
$video  = "38.03.mp4"

# MP4 con pista de subtítulos en inglés (sin recodificar)
& $ffmpeg -y -i $video -sub_charenc UTF-8 -i "38.03.en.srt" `
  -map 0:v -map 0:a? -map 1:0 -c:v copy -c:a copy -c:s mov_text `
  -metadata:s:s:0 language=eng -metadata:s:s:0 title="English" -disposition:s:0 default `
  "38.03.en.mp4"

# MP4 con pista de subtítulos en español de España (sin recodificar)
& $ffmpeg -y -i $video -sub_charenc UTF-8 -i "38.03.es-ES.srt" `
  -map 0:v -map 0:a? -map 1:0 -c:v copy -c:a copy -c:s mov_text `
  -metadata:s:s:0 language=spa -metadata:s:s:0 title="Espanol (Espana)" -disposition:s:0 default `
  "38.03.es-ES.mp4"
```

En Linux puedes lanzar el script descargado directamente con `pwsh ./incrustar_subtitulos_linux.ps1` o con `chmod +x incrustar_subtitulos_linux.ps1 && ./incrustar_subtitulos_linux.ps1`.

### Identidad visual y soporte

<p align="center">
  <img src="./public/brand/SubStudioSoporte.jpg" alt="Guía y soporte de SubStudio" width="100%" />
</p>

| Pieza | Archivo | Relación | Uso |
| :--- | :--- | :---: | :--- |
| Logo circular | `public/brand/substudio-logo.jpg` | 1:1 | Cabecera y documentación |
| Banner principal | `public/brand/SubStudioBanner.jpg` | 16:9 | Portada GitHub y OpenGraph |
| Bienvenida | `public/brand/SubStudioWelcome.jpg` | 16:9 | Flujo visual y vista previa |
| Arte lateral | `public/brand/SubStudioLateral.jpg` | 2:3 | Barra lateral e instalador |
| Soporte | `public/brand/SubStudioSoporte.jpg` | 16:9 | Guía FFmpeg y ayuda |
| Icono lanzador | `public/brand/SubStudioLauncher.jpg` | 1:1 | Favicon e icono de escritorio |

### Estructura del proyecto

```text
├── public/
│   └── brand/              # 6 piezas de identidad visual listas para GitHub
├── src/
│   ├── assets/images/      # Recursos gráficos generados
│   ├── components/         # TopBar, Sidebar, SubtitleEditor, PreviewPlayer, SrtRawViewer, PowerShellPanel, BrandKitPanel, ImportModal
│   ├── constants/          # Registro de recursos de marca
│   ├── data/               # Correcciones es-ES / ASR
│   ├── i18n/               # Traducciones de interfaz (es-ES y en-GB)
│   ├── utils/              # Motor de parseo YouTube -> SRT y generador PowerShell
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

### Tecnologías

- React 19 + TypeScript
- Vite + esbuild `0.28.0` + Tailwind CSS v4
- Lucide React

### Licencia

Distribuido bajo licencia **Apache-2.0**.

---

## English (en-GB)

**SubStudio** is a bilingual (`es-ES` / `en-GB`) web application designed to convert copy-pasted YouTube transcripts (original English and translated Spanish) into cleanly timed **`.srt`** subtitle files, editable inline and ready to embed into `.mp4` videos using **FFmpeg on Windows PowerShell**.

<p align="center">
  <img src="./public/brand/SubStudioWelcome.jpg" alt="SubStudio workflow illustration" width="100%" />
</p>

### Key features

- **Automatic YouTube-to-SubRip (`.srt`) conversion:** strips spoken duration accessibility lines, repairs timestamps accidentally concatenated onto dialogue lines during translation, and computes non-overlapping cue durations.
- **Smart 2-line splitting:** breaks long YouTube transcript segments into readable subtitles (default 42 characters per line) while favouring natural sentence boundaries and punctuation.
- **Spanish (Spain) localisation & ASR fixes:** toggleable refinement pass that fixes common speech-recognition mistakes and adapts phrasing to peninsular Spanish (`es-ES`).
- **Synchronised bilingual editor:** edit English text, Spanish text, and `HH:MM:SS,mmm` timecodes inline, with instant search and reading-speed diagnostics (characters per second).
- **16:9 subtitle preview:** simulated playback canvas with timeline scrubbing, playback speed (`1x`, `2x`, `4x`), and English, Spanish, or dual-language display modes.
- **FFmpeg PowerShell script generator (Windows & Linux):** builds ready-to-run `.ps1` scripts for Windows (`CRLF`, `C:\Program Files\ffmpeg\bin\ffmpeg.exe`) and Linux (`LF`, `#!/usr/bin/env pwsh`, `/usr/bin/ffmpeg`) in two modes:
  - **Softsub track (`mov_text`):** near-instant stream copy with zero quality loss (`-c:v copy -c:a copy`).
  - **Burned-in subtitles (`subtitles` / hardsub):** always visible on any television or media player, with configurable font size (`Arial` on Windows, `DejaVu Sans` on Linux).
- **Fully bilingual interface (`es-ES` & `en-GB`):** instant language switching from the sidebar with browser persistence.
- **Bundled Brand Identity Kit:** all 6 visual identity assets are integrated into the app and downloadable from the **Brand Kit** tab.

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or newer
- [FFmpeg](https://ffmpeg.org/download.html) and [PowerShell (`pwsh`)](https://learn.microsoft.com/powershell/scripting/install/installing-powershell):
  - **Windows:** e.g. `C:\Program Files\ffmpeg\bin\ffmpeg.exe`
  - **Linux:** `/usr/bin/ffmpeg` (`sudo apt install ffmpeg`) and `pwsh`

### Local setup & development

```bash
# 1. Clone the repository
git clone <repository-url>
cd <project-folder>

# 2. Install dependencies
npm install

# 3. Start the development server (port 3000)
npm run dev

# 4. Build for production
npm run build
```

### Example PowerShell & FFmpeg workflow (Windows & Linux)

Place your source video (e.g. `38.03.mp4`) and both downloaded `.srt` files (`38.03.en.srt` and `38.03.es-ES.srt`) in the same folder, then run the `.ps1` script:

```powershell
# Windows: $ffmpeg = "C:\Program Files\ffmpeg\bin\ffmpeg.exe"
# Linux:   $ffmpeg = "/usr/bin/ffmpeg"
$ffmpeg = "/usr/bin/ffmpeg"
$video  = "38.03.mp4"

# MP4 with embedded English subtitle track (no re-encoding)
& $ffmpeg -y -i $video -sub_charenc UTF-8 -i "38.03.en.srt" `
  -map 0:v -map 0:a? -map 1:0 -c:v copy -c:a copy -c:s mov_text `
  -metadata:s:s:0 language=eng -metadata:s:s:0 title="English" -disposition:s:0 default `
  "38.03.en.mp4"

# MP4 with embedded Spanish (Spain) subtitle track (no re-encoding)
& $ffmpeg -y -i $video -sub_charenc UTF-8 -i "38.03.es-ES.srt" `
  -map 0:v -map 0:a? -map 1:0 -c:v copy -c:a copy -c:s mov_text `
  -metadata:s:s:0 language=spa -metadata:s:s:0 title="Espanol (Espana)" -disposition:s:0 default `
  "38.03.es-ES.mp4"
```

On Linux, run the downloaded script with `pwsh ./embed_subtitles_linux.ps1`, or make it executable using `chmod +x embed_subtitles_linux.ps1 && ./embed_subtitles_linux.ps1`.

### Brand identity & support

<p align="center">
  <img src="./public/brand/SubStudioSoporte.jpg" alt="SubStudio support and guide banner" width="100%" />
</p>

| Asset | File | Ratio | Purpose |
| :--- | :--- | :---: | :--- |
| Circular logo | `public/brand/substudio-logo.jpg` | 1:1 | Header emblem & docs |
| Main banner | `public/brand/SubStudioBanner.jpg` | 16:9 | GitHub README & OpenGraph |
| Welcome artwork | `public/brand/SubStudioWelcome.jpg` | 16:9 | Workflow showcase & preview |
| Vertical sidebar art | `public/brand/SubStudioLateral.jpg` | 2:3 | Sidebar & installer graphic |
| Support banner | `public/brand/SubStudioSoporte.jpg` | 16:9 | FFmpeg guide & support |
| Launcher icon | `public/brand/SubStudioLauncher.jpg` | 1:1 | Favicon & desktop icon |

### Project structure

```text
├── public/
│   └── brand/              # 6 brand identity assets ready for GitHub
├── src/
│   ├── assets/images/      # Generated brand imagery
│   ├── components/         # TopBar, Sidebar, SubtitleEditor, PreviewPlayer, SrtRawViewer, PowerShellPanel, BrandKitPanel, ImportModal
│   ├── constants/          # Brand asset registry
│   ├── data/               # es-ES localisation & ASR overrides
│   ├── i18n/               # Interface translations (es-ES & en-GB)
│   ├── utils/              # YouTube-to-SRT engine and PowerShell script builder
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

### Tech stack

- React 19 + TypeScript
- Vite + esbuild `0.28.0` + Tailwind CSS v4
- Lucide React

### Licence

Released under the **Apache-2.0** licence.
