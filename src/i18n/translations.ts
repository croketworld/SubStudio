export type Locale = 'es-ES' | 'en-GB';

export interface TranslationBundle {
  documentTitle: string;
  nav: {
    ariaLabel: string;
    editor: string;
    preview: string;
    raw: string;
    powershell: string;
    brand: string;
    downloadBoth: string;
    downloadedFeedback: string;
  };
  brandKit: {
    title: string;
    subtitle: string;
    download: string;
    assets: {
      logo: { title: string; description: string };
      banner: { title: string; description: string };
      welcome: { title: string; description: string };
      lateral: { title: string; description: string };
      soporte: { title: string; description: string };
      launcher: { title: string; description: string };
    };
  };
  sidebar: {
    languageLabel: string;
    youtubeMarks: string;
    srtBlocks: string;
    settingsTitle: string;
    correctionsTitle: string;
    correctionsDesc: string;
    smartSplitTitle: string;
    smartSplitDesc: string;
    charsPerLine: string;
    maxDuration: string;
    globalOffset: string;
    exportTitle: string;
    ps1WinFilename: string;
    ps1LinuxFilename: string;
    importButton: string;
    resetEditsButton: string;
  };
  editor: {
    title: string;
    subtitle: string;
    subtitlesCount: string;
    avgSpeed: string;
    cpsUnit: string;
    readingWarnings: string;
    searchPlaceholder: string;
    filterAriaLabel: string;
    filterAll: string;
    filterWarnings: string;
    filterEdited: string;
    emptyTitle: string;
    emptyDesc: string;
    showAllButton: string;
    colIndex: string;
    colTime: string;
    colEn: string;
    colEs: string;
    colReading: string;
    editStartTitle: string;
    editEndTitle: string;
    enAriaPrefix: string;
    esAriaPrefix: string;
    statusReview: string;
    statusOk: string;
  };
  preview: {
    title: string;
    subtitle: (videoLabel: string) => string;
    langGroupAria: string;
    langEs: string;
    langEn: string;
    langDual: string;
    noActiveDialogue: string;
    timelineAria: string;
    prevCueAria: string;
    nextCueAria: string;
    pause: string;
    play: string;
    speed: string;
    jumpTitle: string;
  };
  raw: {
    title: string;
    subtitle: string;
    enSubtitle: string;
    esSubtitle: string;
    linesUnit: string;
    copied: string;
    copy: string;
    download: string;
  };
  powershell: {
    title: string;
    subtitlePrefix: string;
    subtitleMiddle: string;
    subtitleSuffix: string;
    platformGroupAria: string;
    platformWindows: string;
    platformLinux: string;
    modeGroupAria: string;
    modeSoftsub: string;
    modeHardsub: string;
    ffmpegPathLabelWin: string;
    ffmpegPathLabelLinux: string;
    workDirLabelWin: string;
    workDirLabelLinux: string;
    workDirPlaceholder: string;
    inputVideoLabel: string;
    fontSizeLabel: string;
    behaviorLabel: string;
    softsubDescBefore: string;
    softsubDescMiddle: string;
    softsubDescAfter: string;
    enOutLabel: string;
    esOutLabel: string;
    terminalPrefixWin: string;
    terminalPrefixLinux: string;
    terminalSoftsub: string;
    terminalHardsub: string;
    copied: string;
    copyCommand: string;
    downloadPs1Win: string;
    downloadPs1Linux: string;
    howToTitleWin: string;
    howToTitleLinux: string;
    step1Part1: string;
    step1Part2: string;
    step1Part3: string;
    step2Part1: string;
    step2Part2: string;
    linuxStep2Part1: string;
    linuxStep2Part2: string;
    linuxStep2Part3: string;
    step3Part1: string;
    step3StrongSoft: string;
    step3Part2: string;
    step3Part3: string;
    step3StrongHard: string;
    step3End: string;
  };
  importModal: {
    title: string;
    closeAria: string;
    enLabel: string;
    esLabel: string;
    loadFile: string;
    enPlaceholder: string;
    esPlaceholder: string;
    restoreDefault: string;
    cancel: string;
    generate: string;
    customLabel: string;
  };
  app: {
    loadErrorTitle: string;
    loadErrorFallback: string;
    loadErrorFetch: string;
    retry: string;
    manualImport: string;
  };
  diagnostics: {
    fastReading: string;
    moreThanTwoLines: string;
    longLine: (limit: number) => string;
    shortDuration: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  'es-ES': {
    documentTitle: 'SubStudio — Generador SRT y FFmpeg',
    nav: {
      ariaLabel: 'Secciones principales',
      editor: 'Editor',
      preview: 'Vista previa',
      raw: 'Archivos SRT',
      powershell: 'PowerShell FFmpeg',
      brand: 'Identidad',
      downloadBoth: 'Descargar ambos SRT',
      downloadedFeedback: 'SRT descargados',
    },
    brandKit: {
      title: 'Identidad visual de SubStudio',
      subtitle:
        'Colección completa de 6 piezas inspiradas en la línea gráfica de Croketworld e ImgToIcon, listas para repositorio, instalador y documentación.',
      download: 'Descargar',
      assets: {
        banner: {
          title: 'Banner principal',
          description: 'Cabecera panorámica para el README de GitHub, portada web y tarjeta OpenGraph.',
        },
        welcome: {
          title: 'Ilustración de bienvenida',
          description: 'Escena de flujo de trabajo: vídeo original a pistas bilingües EN y ES-ES.',
        },
        soporte: {
          title: 'Cabecera de soporte y guía',
          description: 'Arte visual para documentación, ayuda de FFmpeg y sección de soporte.',
        },
        logo: {
          title: 'Logotipo circular',
          description: 'Emblema vectorial plano en azul marino y hielo para cabecera y documentación.',
        },
        launcher: {
          title: 'Icono lanzador (App / Favicon)',
          description: 'Icono de escritorio con acabado biselado y distintivo de exportación.',
        },
        lateral: {
          title: 'Arte vertical lateral',
          description: 'Composición 2:3 para barras laterales, instaladores y tarjetas verticales.',
        },
      },
    },
    sidebar: {
      languageLabel: 'Idioma de la interfaz',
      youtubeMarks: 'marcas YouTube',
      srtBlocks: 'bloques SRT',
      settingsTitle: 'Ajustes de generación',
      correctionsTitle: 'Adaptación es-ES y corrección ASR',
      correctionsDesc:
        'Corrige «vosotros», cacahuetes, mechero, Badulaque, Apu y Marge.',
      smartSplitTitle: 'División inteligente (máx. 2 líneas)',
      smartSplitDesc:
        'Reparte bloques largos de YouTube en subtítulos cómodos de leer.',
      charsPerLine: 'Caracteres por línea',
      maxDuration: 'Duración máx. por bloque',
      globalOffset: 'Desfase global',
      exportTitle: 'Exportar archivos',
      ps1WinFilename: 'incrustar_subtitulos_win.ps1',
      ps1LinuxFilename: 'incrustar_subtitulos_linux.ps1',
      importButton: 'Importar transcripciones',
      resetEditsButton: 'Deshacer ediciones manuales',
    },
    editor: {
      title: 'Editor bilingüe de subtítulos',
      subtitle:
        'Edita textos o marcas de tiempo directamente; los archivos SRT se actualizan al instante.',
      subtitlesCount: 'subtítulos',
      avgSpeed: 'Velocidad media',
      cpsUnit: 'car./s',
      readingWarnings: 'avisos de lectura',
      searchPlaceholder:
        'Buscar texto en inglés, español o marca (ej. 13:25)...',
      filterAriaLabel: 'Filtrar subtítulos',
      filterAll: 'Todos',
      filterWarnings: 'Con avisos',
      filterEdited: 'Editados',
      emptyTitle: 'No hay subtítulos que coincidan con el filtro actual.',
      emptyDesc: 'Prueba a limpiar la búsqueda o selecciona «Todos».',
      showAllButton: 'Mostrar todos los subtítulos',
      colIndex: '#',
      colTime: 'Tiempo SRT',
      colEn: 'Inglés (en)',
      colEs: 'Español de España (es-ES)',
      colReading: 'Lectura',
      editStartTitle: 'Editar tiempo de inicio',
      editEndTitle: 'Editar tiempo de fin',
      enAriaPrefix: 'Texto en inglés del subtítulo',
      esAriaPrefix: 'Texto en español de España del subtítulo',
      statusReview: 'Revisar',
      statusOk: 'Correcto',
    },
    preview: {
      title: 'Vista previa de subtítulos',
      subtitle: (videoLabel) =>
        `Simula la lectura en pantalla 16:9 para comprobar saltos de línea y tiempos sobre ${videoLabel}.`,
      langGroupAria: 'Idioma de vista previa',
      langEs: 'Español (es-ES)',
      langEn: 'Inglés (en)',
      langDual: 'Doble idioma',
      noActiveDialogue: 'Sin diálogo activo en este instante',
      timelineAria: 'Línea de tiempo del vídeo',
      prevCueAria: 'Subtítulo anterior',
      nextCueAria: 'Subtítulo siguiente',
      pause: 'Pausar',
      play: 'Reproducir',
      speed: 'Velocidad',
      jumpTitle: 'Saltar a un momento concreto',
    },
    raw: {
      title: 'Archivos SRT generados',
      subtitle:
        'Formato SubRip estándar en UTF-8 compatible con FFmpeg en Windows y Linux.',
      enSubtitle: 'Inglés (eng)',
      esSubtitle: 'Español de España (spa)',
      linesUnit: 'líneas',
      copied: 'Copiado',
      copy: 'Copiar',
      download: 'Descargar',
    },
    powershell: {
      title: 'Comando PowerShell para FFmpeg',
      subtitlePrefix: 'Genera dos archivos MP4 a partir de ',
      subtitleMiddle: ', cada uno con su idioma y su archivo ',
      subtitleSuffix: ' incrustado (compatible con Windows y Linux).',
      platformGroupAria: 'Sistema operativo de destino',
      platformWindows: 'Windows',
      platformLinux: 'Linux (pwsh)',
      modeGroupAria: 'Modo de incrustación de subtítulos',
      modeSoftsub: 'Pista incrustada (rápido)',
      modeHardsub: 'Quemados en vídeo (hardsub)',
      ffmpegPathLabelWin: 'Ruta de ffmpeg.exe (Windows)',
      ffmpegPathLabelLinux: 'Ruta de ffmpeg (Linux)',
      workDirLabelWin: 'Carpeta de trabajo (opcional, ej. C:\\Videos\\38x03)',
      workDirLabelLinux: 'Carpeta de trabajo (opcional, ej. /home/usuario/Videos/38x03)',
      workDirPlaceholder: 'Déjalo vacío si ya estás en la carpeta del vídeo',
      inputVideoLabel: 'Vídeo original',
      fontSizeLabel: 'Tamaño de fuente quemada',
      behaviorLabel: 'Comportamiento del modo elegido',
      softsubDescBefore: 'Copia vídeo y audio sin recodificar (',
      softsubDescMiddle: ') e incrusta el SRT como pista ',
      softsubDescAfter: ' activada por defecto (eng / spa). Tarda solo unos segundos.',
      enOutLabel: 'MP4 de salida (Inglés)',
      esOutLabel: 'MP4 de salida (Español de España)',
      terminalPrefixWin: 'Windows PowerShell (CRLF)',
      terminalPrefixLinux: 'Linux PowerShell / pwsh (LF)',
      terminalSoftsub: 'Pista mov_text (sin recodificar)',
      terminalHardsub: 'Filtro subtitles (quemado H.264)',
      copied: 'Copiado',
      copyCommand: 'Copiar comando',
      downloadPs1Win: 'Descargar .ps1 (Windows)',
      downloadPs1Linux: 'Descargar .ps1 (Linux)',
      howToTitleWin: 'Cómo ejecutarlo en Windows',
      howToTitleLinux: 'Cómo ejecutarlo en Linux (PowerShell / pwsh)',
      step1Part1: 'Descarga ',
      step1Part2: ' y ',
      step1Part3: ' en la misma carpeta donde tienes ',
      step2Part1: 'Abre PowerShell en esa carpeta (clic derecho manteniendo ',
      step2Part2: ' → «Abrir en Terminal»).',
      linuxStep2Part1: 'Abre una terminal en esa carpeta y ejecuta ',
      linuxStep2Part2: ' (o dale permisos con ',
      linuxStep2Part3: ' y ejecútalo directamente). Asegúrate de tener instalados ffmpeg y pwsh.',
      step3Part1: 'Con ',
      step3StrongSoft: 'Pista incrustada',
      step3Part2:
        ' el vídeo no pierde calidad y termina en segundos; si lo vas a ver en una TV que no lee pistas ',
      step3Part3: ', cambia a ',
      step3StrongHard: 'Quemados en vídeo',
      step3End: '.',
    },
    importModal: {
      title: 'Importar transcripciones de YouTube',
      closeAria: 'Cerrar ventana',
      enLabel: 'Transcripción en inglés (.txt)',
      esLabel: 'Transcripción en español (.txt)',
      loadFile: 'Cargar archivo',
      enPlaceholder: 'Pega aquí la transcripción de YouTube en inglés...',
      esPlaceholder: 'Pega aquí la transcripción traducida al español...',
      restoreDefault: 'Restaurar archivos 38x03 adjuntos',
      cancel: 'Cancelar',
      generate: 'Generar subtítulos',
      customLabel: 'Transcripción personalizada',
    },
    app: {
      loadErrorTitle: 'No se pudieron cargar las transcripciones',
      loadErrorFallback: 'Error al leer los archivos.',
      loadErrorFetch: 'No se pudieron cargar las transcripciones adjuntas.',
      retry: 'Reintentar',
      manualImport: 'Importar manualmente',
    },
    diagnostics: {
      fastReading: 'Lectura rápida (>24 car./s)',
      moreThanTwoLines: 'Más de 2 líneas',
      longLine: (limit) => `Línea larga (>${limit} car.)`,
      shortDuration: 'Duración muy corta (<0.9 s)',
    },
  },
  'en-GB': {
    documentTitle: 'SubStudio — SRT & FFmpeg Generator',
    nav: {
      ariaLabel: 'Main sections',
      editor: 'Editor',
      preview: 'Preview',
      raw: 'SRT Files',
      powershell: 'PowerShell FFmpeg',
      brand: 'Brand Kit',
      downloadBoth: 'Download both SRTs',
      downloadedFeedback: 'SRTs downloaded',
    },
    brandKit: {
      title: 'SubStudio Brand Identity',
      subtitle:
        'Complete 6-piece visual identity set inspired by Croketworld and ImgToIcon, ready for GitHub, installers, and documentation.',
      download: 'Download',
      assets: {
        banner: {
          title: 'Header Banner',
          description: 'Widescreen header for the GitHub README, web hero, and OpenGraph social cards.',
        },
        welcome: {
          title: 'Welcome Illustration',
          description: 'Workflow visual showing a source video flowing into bilingual EN and ES-ES outputs.',
        },
        soporte: {
          title: 'Support & Guide Banner',
          description: 'Artwork designed for FFmpeg guides, troubleshooting, and support pages.',
        },
        logo: {
          title: 'Circular Emblem Logo',
          description: 'Clean flat navy-and-ice emblem for navigation headers and print/docs.',
        },
        launcher: {
          title: 'Launcher Icon (App / Favicon)',
          description: 'Bevelled desktop application tile with an ice-blue export badge.',
        },
        lateral: {
          title: 'Vertical Sidebar Artwork',
          description: '2:3 vertical composition for side panels, installer wizards, and tall cards.',
        },
      },
    },
    sidebar: {
      languageLabel: 'Interface language',
      youtubeMarks: 'YouTube timestamps',
      srtBlocks: 'SRT cues',
      settingsTitle: 'Generation settings',
      correctionsTitle: 'es-ES localisation & ASR fixes',
      correctionsDesc:
        'Fixes Spanish (Spain) phrasing and auto-caption names (Apu, Marge, Moe).',
      smartSplitTitle: 'Smart splitting (max 2 lines)',
      smartSplitDesc:
        'Splits long YouTube blocks into comfortable, readable subtitle cues.',
      charsPerLine: 'Characters per line',
      maxDuration: 'Max cue duration',
      globalOffset: 'Global sync offset',
      exportTitle: 'Export files',
      ps1WinFilename: 'embed_subtitles_win.ps1',
      ps1LinuxFilename: 'embed_subtitles_linux.ps1',
      importButton: 'Import transcripts',
      resetEditsButton: 'Revert manual edits',
    },
    editor: {
      title: 'Bilingual subtitle editor',
      subtitle:
        'Edit dialogue or timecodes inline; both SRT files update immediately.',
      subtitlesCount: 'subtitles',
      avgSpeed: 'Average speed',
      cpsUnit: 'ch/s',
      readingWarnings: 'reading alerts',
      searchPlaceholder:
        'Search English text, Spanish text, or timestamp (e.g. 13:25)...',
      filterAriaLabel: 'Filter subtitles',
      filterAll: 'All',
      filterWarnings: 'With alerts',
      filterEdited: 'Edited',
      emptyTitle: 'No subtitles match the current filter.',
      emptyDesc: 'Try clearing the search query or selecting "All".',
      showAllButton: 'Show all subtitles',
      colIndex: '#',
      colTime: 'SRT Timecode',
      colEn: 'English (en)',
      colEs: 'Spanish — Spain (es-ES)',
      colReading: 'Reading',
      editStartTitle: 'Edit start timecode',
      editEndTitle: 'Edit end timecode',
      enAriaPrefix: 'English text for subtitle',
      esAriaPrefix: 'Spanish (Spain) text for subtitle',
      statusReview: 'Review',
      statusOk: 'Good',
    },
    preview: {
      title: 'Subtitle preview',
      subtitle: (videoLabel) =>
        `Simulate 16:9 playback to verify line breaks and timing over ${videoLabel}.`,
      langGroupAria: 'Preview language',
      langEs: 'Spanish (es-ES)',
      langEn: 'English (en)',
      langDual: 'Dual language',
      noActiveDialogue: 'No active dialogue at this timestamp',
      timelineAria: 'Video timeline',
      prevCueAria: 'Previous subtitle',
      nextCueAria: 'Next subtitle',
      pause: 'Pause',
      play: 'Play',
      speed: 'Speed',
      jumpTitle: 'Jump to a specific cue',
    },
    raw: {
      title: 'Generated SRT files',
      subtitle:
        'Standard UTF-8 SubRip output compatible with FFmpeg on Windows and Linux.',
      enSubtitle: 'English (eng)',
      esSubtitle: 'Spanish — Spain (spa)',
      linesUnit: 'lines',
      copied: 'Copied',
      copy: 'Copy',
      download: 'Download',
    },
    powershell: {
      title: 'FFmpeg PowerShell command',
      subtitlePrefix: 'Generates two MP4 files from ',
      subtitleMiddle: ', each with its language metadata and embedded ',
      subtitleSuffix: ' track (Windows & Linux ready).',
      platformGroupAria: 'Target operating system',
      platformWindows: 'Windows',
      platformLinux: 'Linux (pwsh)',
      modeGroupAria: 'Subtitle embedding mode',
      modeSoftsub: 'Softsub track (fast)',
      modeHardsub: 'Burned-in (hardsub)',
      ffmpegPathLabelWin: 'Path to ffmpeg.exe (Windows)',
      ffmpegPathLabelLinux: 'Path to ffmpeg (Linux)',
      workDirLabelWin: 'Working folder (optional, e.g. C:\\Videos\\38x03)',
      workDirLabelLinux: 'Working folder (optional, e.g. /home/user/Videos/38x03)',
      workDirPlaceholder: 'Leave blank if already inside the video folder',
      inputVideoLabel: 'Source video',
      fontSizeLabel: 'Burned-in font size',
      behaviorLabel: 'Selected mode behaviour',
      softsubDescBefore: 'Stream-copies video and audio with zero quality loss (',
      softsubDescMiddle: ') and embeds the SRT as a default ',
      softsubDescAfter: ' track (eng / spa). Completes in a few seconds.',
      enOutLabel: 'Output MP4 (English)',
      esOutLabel: 'Output MP4 (Spanish — Spain)',
      terminalPrefixWin: 'Windows PowerShell (CRLF)',
      terminalPrefixLinux: 'Linux PowerShell / pwsh (LF)',
      terminalSoftsub: 'mov_text track (no re-encoding)',
      terminalHardsub: 'subtitles filter (H.264 hardsub)',
      copied: 'Copied',
      copyCommand: 'Copy command',
      downloadPs1Win: 'Download .ps1 (Windows)',
      downloadPs1Linux: 'Download .ps1 (Linux)',
      howToTitleWin: 'How to run on Windows',
      howToTitleLinux: 'How to run on Linux (PowerShell / pwsh)',
      step1Part1: 'Save ',
      step1Part2: ' and ',
      step1Part3: ' in the same folder as ',
      step2Part1: 'Open PowerShell in that folder (hold ',
      step2Part2: ' + right-click → "Open in Terminal").',
      linuxStep2Part1: 'Open a terminal in that folder and run ',
      linuxStep2Part2: ' (or make it executable with ',
      linuxStep2Part3: ' and run it directly). Make sure both ffmpeg and pwsh are installed.',
      step3Part1: 'With ',
      step3StrongSoft: 'Softsub track',
      step3Part2:
        ' original quality is preserved and encoding finishes in seconds; if your TV cannot read ',
      step3Part3: ' tracks, switch to ',
      step3StrongHard: 'Burned-in (hardsub)',
      step3End: '.',
    },
    importModal: {
      title: 'Import YouTube transcripts',
      closeAria: 'Close dialogue',
      enLabel: 'English transcript (.txt)',
      esLabel: 'Spanish transcript (.txt)',
      loadFile: 'Load file',
      enPlaceholder: 'Paste the English YouTube transcript here...',
      esPlaceholder: 'Paste the translated Spanish transcript here...',
      restoreDefault: 'Restore bundled 38x03 files',
      cancel: 'Cancel',
      generate: 'Generate subtitles',
      customLabel: 'Custom transcript',
    },
    app: {
      loadErrorTitle: 'Could not load transcripts',
      loadErrorFallback: 'Failed to read transcript files.',
      loadErrorFetch: 'Could not load the bundled transcript files.',
      retry: 'Retry',
      manualImport: 'Import manually',
    },
    diagnostics: {
      fastReading: 'Fast reading speed (>24 ch/s)',
      moreThanTwoLines: 'More than 2 lines',
      longLine: (limit) => `Long line (>${limit} chars)`,
      shortDuration: 'Very short duration (<0.9 s)',
    },
  },
};
