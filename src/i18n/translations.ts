export type Locale = 'es-ES' | 'en-GB';

export interface TranslationBundle {
  documentTitle: string;
  nav: {
    ariaLabel: string;
    editor: string;
    preview: string;
    raw: string;
    powershell: string;
    downloadBoth: string;
    downloadedFeedback: string;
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
    ps1Filename: string;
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
    modeGroupAria: string;
    modeSoftsub: string;
    modeHardsub: string;
    ffmpegPathLabel: string;
    workDirLabel: string;
    workDirPlaceholder: string;
    inputVideoLabel: string;
    fontSizeLabel: string;
    behaviorLabel: string;
    softsubDescBefore: string;
    softsubDescMiddle: string;
    softsubDescAfter: string;
    enOutLabel: string;
    esOutLabel: string;
    terminalSoftsub: string;
    terminalHardsub: string;
    copied: string;
    copyCommand: string;
    downloadPs1: string;
    howToTitle: string;
    step1Part1: string;
    step1Part2: string;
    step1Part3: string;
    step2Part1: string;
    step2Part2: string;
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
      downloadBoth: 'Descargar ambos SRT',
      downloadedFeedback: 'SRT descargados',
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
      ps1Filename: 'incrustar_subtitulos.ps1',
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
        'Formato SubRip estándar en UTF-8 con saltos de línea CRLF compatibles con FFmpeg en Windows.',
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
      subtitleSuffix: ' incrustado.',
      modeGroupAria: 'Modo de incrustación de subtítulos',
      modeSoftsub: 'Pista incrustada (rápido)',
      modeHardsub: 'Quemados en vídeo (hardsub)',
      ffmpegPathLabel: 'Ruta de ffmpeg.exe',
      workDirLabel: 'Carpeta de trabajo (opcional, ej. C:\\Videos\\38x03)',
      workDirPlaceholder: 'Déjalo vacío si ya estás en la carpeta del vídeo',
      inputVideoLabel: 'Vídeo original',
      fontSizeLabel: 'Tamaño de fuente quemada',
      behaviorLabel: 'Comportamiento del modo elegido',
      softsubDescBefore: 'Copia vídeo y audio sin recodificar (',
      softsubDescMiddle: ') e incrusta el SRT como pista ',
      softsubDescAfter: ' activada por defecto (eng / spa). Tarda solo unos segundos.',
      enOutLabel: 'MP4 de salida (Inglés)',
      esOutLabel: 'MP4 de salida (Español de España)',
      terminalSoftsub: 'PowerShell · Pista mov_text (sin recodificar)',
      terminalHardsub: 'PowerShell · Filtro subtitles (quemado H.264)',
      copied: 'Copiado',
      copyCommand: 'Copiar comando',
      downloadPs1: 'Descargar .ps1',
      howToTitle: 'Cómo ejecutarlo en Windows',
      step1Part1: 'Descarga ',
      step1Part2: ' y ',
      step1Part3: ' en la misma carpeta donde tienes ',
      step2Part1: 'Abre PowerShell en esa carpeta (clic derecho manteniendo ',
      step2Part2: ' → «Abrir en Terminal»).',
      step3Part1:
        'Pega el bloque completo y pulsa Intro. Con ',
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
      downloadBoth: 'Download both SRTs',
      downloadedFeedback: 'SRTs downloaded',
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
      ps1Filename: 'embed_subtitles.ps1',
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
        'Standard UTF-8 SubRip output with CRLF line endings ready for FFmpeg on Windows.',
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
      subtitleSuffix: ' track.',
      modeGroupAria: 'Subtitle embedding mode',
      modeSoftsub: 'Softsub track (fast)',
      modeHardsub: 'Burned-in (hardsub)',
      ffmpegPathLabel: 'Path to ffmpeg.exe',
      workDirLabel: 'Working folder (optional, e.g. C:\\Videos\\38x03)',
      workDirPlaceholder: 'Leave blank if already inside the video folder',
      inputVideoLabel: 'Source video',
      fontSizeLabel: 'Burned-in font size',
      behaviorLabel: 'Selected mode behaviour',
      softsubDescBefore: 'Stream-copies video and audio with zero quality loss (',
      softsubDescMiddle: ') and embeds the SRT as a default ',
      softsubDescAfter: ' track (eng / spa). Completes in a few seconds.',
      enOutLabel: 'Output MP4 (English)',
      esOutLabel: 'Output MP4 (Spanish — Spain)',
      terminalSoftsub: 'PowerShell · mov_text track (no re-encoding)',
      terminalHardsub: 'PowerShell · subtitles filter (H.264 hardsub)',
      copied: 'Copied',
      copyCommand: 'Copy command',
      downloadPs1: 'Download .ps1',
      howToTitle: 'How to run on Windows',
      step1Part1: 'Save ',
      step1Part2: ' and ',
      step1Part3: ' in the same folder as ',
      step2Part1: 'Open PowerShell in that folder (hold ',
      step2Part2: ' + right-click → "Open in Terminal").',
      step3Part1: 'Paste the full script and press Enter. ',
      step3StrongSoft: 'Softsub track',
      step3Part2:
        ' preserves original quality and finishes in seconds; if your TV cannot read ',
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
