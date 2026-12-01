# SubStudio — Generador SRT y FFmpeg / SRT & FFmpeg Generator

[Español (es-ES)](#español-es-es) · [English (en-GB)](#english-en-gb)

---

## Español (es-ES)

**SubStudio** es una herramienta web bilingüe (`es-ES` / `en-GB`) diseñada para convertir transcripciones copiadas de YouTube (en inglés y traducidas al español) en archivos de subtítulos **`.srt`** perfectamente sincronizados, revisables en línea y listos para incrustar en archivos `.mp4` mediante **FFmpeg en PowerShell**.

### Características principales

- **Conversión automática desde YouTube a SubRip (`.srt`):** limpia líneas habladas de duración (`2 minutos y 7 segundos`), repara marcas de tiempo pegadas accidentalmente al final de una frase tras traducir y calcula duraciones naturales sin solapamientos.
- **División inteligente en 2 líneas:** reparte bloques largos en subtítulos legibles (por defecto 42 caracteres por línea) priorizando pausas naturales y signos de puntuación.
- **Adaptación a español de España (`es-ES`) y corrección ASR:** incluye una opción activable para pulir errores frecuentes de la transcripción automática y adaptar modismos al español peninsular.
- **Editor bilingüe sincronizado:** edición directa en tabla de textos y marcas de tiempo (`HH:MM:SS,mmm`), búsqueda instantánea y control de velocidad de lectura (caracteres por segundo).
- **Vista previa 16:9:** simulador de reproducción con línea de tiempo, velocidad (`1x`, `2x`, `4x`) y modo inglés, español o doble idioma.
- **Generador de comandos PowerShell para FFmpeg:** crea automáticamente scripts `.ps1` listos para Windows en dos modos:
  - **Pista incrustada (`mov_text`):** instantáneo y sin recodificar vídeo ni audio (`-c:v copy -c:a copy`).
  - **Subtítulos quemados (`subtitles` / hardsub):** siempre visibles en cualquier televisor o reproductor, con control de tamaño de fuente.
- **Interfaz 100 % bilingüe (`es-ES` y `en-GB`):** cambia de idioma al instante desde la barra lateral con persistencia en navegador.

### Requisitos previos

- [Node.js](https://nodejs.org/) 20 o superior
- [FFmpeg para Windows](https://ffmpeg.org/download.html) (por ejemplo instalado en `C:\Program Files\ffmpeg\bin\ffmpeg.exe`) si vas a ejecutar los scripts generados localmente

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

### Ejemplo de flujo con PowerShell y FFmpeg

Coloca tu vídeo original (por ejemplo `38.03.mp4`) y los dos archivos `.srt` descargados (`38.03.en.srt` y `38.03.es-ES.srt`) en la misma carpeta y ejecuta en PowerShell:

```powershell
$ffmpeg = "C:\Program Files\ffmpeg\bin\ffmpeg.exe"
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

### Estructura del proyecto

```text
├── public/                 # Transcripciones de ejemplo y SRT generados
├── src/
│   ├── components/         # TopBar, Sidebar, SubtitleEditor, PreviewPlayer, SrtRawViewer, PowerShellPanel, ImportModal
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
- Vite + Tailwind CSS v4
- Lucide React

### Licencia

Distribuido bajo licencia **Apache-2.0**.

---

## English (en-GB)

**SubStudio** is a bilingual (`es-ES` / `en-GB`) web application designed to convert copy-pasted YouTube transcripts (original English and translated Spanish) into cleanly timed **`.srt`** subtitle files, editable inline and ready to embed into `.mp4` videos using **FFmpeg on Windows PowerShell**.

### Key features

- **Automatic YouTube-to-SubRip (`.srt`) conversion:** strips spoken duration accessibility lines, repairs timestamps accidentally concatenated onto dialogue lines during translation, and computes non-overlapping cue durations.
- **Smart 2-line splitting:** breaks long YouTube transcript segments into readable subtitles (default 42 characters per line) while favouring natural sentence boundaries and punctuation.
- **Spanish (Spain) localisation & ASR fixes:** toggleable refinement pass that fixes common speech-recognition mistakes and adapts phrasing to peninsular Spanish (`es-ES`).
- **Synchronised bilingual editor:** edit English text, Spanish text, and `HH:MM:SS,mmm` timecodes inline, with instant search and reading-speed diagnostics (characters per second).
- **16:9 subtitle preview:** simulated playback canvas with timeline scrubbing, playback speed (`1x`, `2x`, `4x`), and English, Spanish, or dual-language display modes.
- **FFmpeg PowerShell script generator:** builds ready-to-run `.ps1` scripts for Windows in two modes:
  - **Softsub track (`mov_text`):** near-instant stream copy with zero quality loss (`-c:v copy -c:a copy`).
  - **Burned-in subtitles (`subtitles` / hardsub):** always visible on any television or media player, with configurable font size.
- **Fully bilingual interface (`es-ES` & `en-GB`):** instant language switching from the sidebar with browser persistence.

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or newer
- [FFmpeg for Windows](https://ffmpeg.org/download.html) (for example installed at `C:\Program Files\ffmpeg\bin\ffmpeg.exe`) to run the generated PowerShell commands locally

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

### Example PowerShell & FFmpeg workflow

Place your source video (e.g. `38.03.mp4`) and both downloaded `.srt` files (`38.03.en.srt` and `38.03.es-ES.srt`) in the same folder, then run in PowerShell:

```powershell
$ffmpeg = "C:\Program Files\ffmpeg\bin\ffmpeg.exe"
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

### Project structure

```text
├── public/                 # Sample transcripts and generated SRT files
├── src/
│   ├── components/         # TopBar, Sidebar, SubtitleEditor, PreviewPlayer, SrtRawViewer, PowerShellPanel, ImportModal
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
- Vite + Tailwind CSS v4
- Lucide React

### Licence

Released under the **Apache-2.0** licence.
