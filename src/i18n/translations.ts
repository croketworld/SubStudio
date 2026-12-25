export type Locale = 'es-ES' | 'en-GB';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface TutorialStepCopy {
  title: string;
  body: string;
}

export interface TranslationBundle {
  documentTitle: string;
  nav: {
    ariaLabel: string;
    editor: string;
    preview: string;
    raw: string;
    powershell: string;
    tutorial: string;
    languageAria: string;
    themeAria: string;
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    downloadBoth: string;
    downloadedFeedback: string;
  };
  sidebar: {
    youtubeMarks: string;
    srtBlocks: string;
    settingsTitle: string;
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
    lateralAlt: string;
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
    invalidTime: string;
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
    loadVideo: string;
    changeVideo: string;
    unloadVideo: string;
    videoLoadedHint: string;
    simulatedHint: string;
    dropVideoHint: string;
    videoError: string;
    muteAria: string;
    unmuteAria: string;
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
    supportAlt: string;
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
    invalid: string;
    closeAria: string;
    enLabel: string;
    esLabel: string;
    loadFile: string;
    enPlaceholder: string;
    esPlaceholder: string;
    restoreDefault: string;
    cancel: string;
    generate: string;
    nameLabel: string;
    defaultName: string;
  };
  footer: {
    signature: string;
    githubLabel: string;
    githubAria: string;
  };
  tutorial: {
    closeAria: string;
    prevAria: string;
    nextAria: string;
    finish: string;
    stepOf: (current: number, total: number) => string;
    steps: {
      import: TutorialStepCopy;
      settings: TutorialStepCopy;
      editor: TutorialStepCopy;
      videoLoader: TutorialStepCopy;
      previewStage: TutorialStepCopy;
      rawSrt: TutorialStepCopy;
      powershell: TutorialStepCopy;
      download: TutorialStepCopy;
    };
  };
  app: {
    notSaved: string;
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
      tutorial: 'Tutorial',
      languageAria: 'Seleccionar idioma',
      themeAria: 'Seleccionar tema visual',
      themeSystem: 'Sistema',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      downloadBoth: 'Descargar ambos SRT',
      downloadedFeedback: 'SRT descargados',
    },
    sidebar: {
      youtubeMarks: 'marcas YouTube',
      srtBlocks: 'bloques SRT',
      settingsTitle: 'Ajustes de generación',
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
      lateralAlt: 'Ilustración lateral de SubStudio',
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
      invalidTime: 'Usa HH:MM:SS,mmm, con el inicio antes del fin.',
      enAriaPrefix: 'Texto en inglés del subtítulo',
      esAriaPrefix: 'Texto en español de España del subtítulo',
      statusReview: 'Revisar',
      statusOk: 'Correcto',
    },
    preview: {
      title: 'Vista previa de subtítulos',
      subtitle: (videoLabel) =>
        `Carga tu vídeo real o usa la simulación 16:9 para comprobar saltos de línea y sincronización con ${videoLabel}.`,
      langGroupAria: 'Idioma de vista previa',
      langEs: 'Español (es-ES)',
      langEn: 'Inglés (en)',
      langDual: 'Doble idioma',
      loadVideo: 'Cargar vídeo real (.mp4)',
      changeVideo: 'Cambiar vídeo',
      unloadVideo: 'Quitar vídeo',
      videoLoadedHint: 'Reproduciendo vídeo local en tu navegador (sin subidas)',
      simulatedHint: 'Modo simulado · Carga tu archivo .mp4 para comprobar la sincronización real',
      dropVideoHint: 'Suelta aquí el vídeo para previsualizarlo',
      videoError:
        'Este navegador no puede reproducir el archivo. Prueba con un MP4 (H.264). El script de FFmpeg sí puede funcionar con él.',
      muteAria: 'Silenciar audio',
      unmuteAria: 'Activar audio',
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
      workDirLabelWin: 'Carpeta de trabajo (opcional, ej. C:\\Videos\\mi-video)',
      workDirLabelLinux: 'Carpeta de trabajo (opcional, ej. /home/usuario/Videos/mi-video)',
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
      supportAlt: 'Soporte y guía de FFmpeg para SubStudio',
      step1Part1: 'Descarga ',
      step1Part2: ' y ',
      step1Part3: ' en la misma carpeta donde tienes ',
      step2Part1: 'Abre PowerShell en esa carpeta (clic derecho manteniendo ',
      step2Part2: ' → «Abrir en Terminal») y ejecuta ',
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
      title: 'Importar transcripciones o SRT',
      invalid: 'No se han encontrado marcas de tiempo en alguno de los textos. Usa una transcripción de YouTube o un archivo SRT.',
      closeAria: 'Cerrar ventana',
      enLabel: 'Transcripción en inglés (.txt o .srt)',
      esLabel: 'Transcripción en español (.txt o .srt)',
      loadFile: 'Cargar archivo',
      enPlaceholder: 'Pega aquí la transcripción de YouTube en inglés...',
      esPlaceholder: 'Pega aquí la transcripción traducida al español...',
      restoreDefault: 'Restaurar el ejemplo',
      cancel: 'Cancelar',
      generate: 'Generar subtítulos',
      nameLabel: 'Nombre de los archivos',
      defaultName: 'subtitulos',
    },
    footer: {
      signature: 'Desarrollado por CroketWorld',
      githubLabel: 'Repositorio en GitHub',
      githubAria: 'Abrir repositorio SubStudio en GitHub en una nueva pestaña',
    },
    tutorial: {
      closeAria: 'Cerrar tutorial',
      prevAria: 'Paso anterior',
      nextAria: 'Siguiente paso',
      finish: 'Finalizar',
      stepOf: (current, total) => `Paso ${current} de ${total}`,
      steps: {
        import: {
          title: '1. Importa tus transcripciones',
          body: 'Desde aquí puedes cargar o pegar nuevas transcripciones copiadas de YouTube (en inglés y en español). SubStudio limpia automáticamente las marcas de tiempo pegadas y los textos de duración.',
        },
        settings: {
          title: '2. Ajusta la sincronización y el formato',
          body: 'Divide los bloques largos en subtítulos de dos líneas, ajusta el límite de caracteres o aplica un desfase global en milisegundos.',
        },
        editor: {
          title: '3. Revisa y edita subtítulos en línea',
          body: 'Haz clic en cualquier frase o marca de tiempo SRT para corregirla al vuelo. La columna de lectura te avisa si algún subtítulo supera los 24 caracteres por segundo.',
        },
        videoLoader: {
          title: '4. Carga el vídeo real en la vista previa',
          body: 'Selecciona tu archivo .mp4 local (o arrástralo sobre el reproductor) para comprobar los subtítulos encima de la imagen y el audio reales, sin subir el vídeo a ningún servidor.',
        },
        previewStage: {
          title: '5. Comprueba ambos idiomas en tiempo real',
          body: 'Alterna entre Español (es-ES), Inglés o Doble idioma, cambia la velocidad de reproducción y salta entre subtítulos para verificar que encajan al milisegundo.',
        },
        rawSrt: {
          title: '6. Inspecciona los archivos .srt listos',
          body: 'Aquí tienes el resultado final en formato SubRip UTF-8 para ambos idiomas. Puedes copiar el texto completo o descargar cada archivo .srt por separado.',
        },
        powershell: {
          title: '7. Elige Windows o Linux y genera tu script FFmpeg',
          body: 'Selecciona Windows o Linux (pwsh), elige entre pista incrustada sin pérdida (mov_text) o subtítulos quemados (hardsub), y personaliza la ruta de FFmpeg antes de descargar el archivo .ps1.',
        },
        download: {
          title: '8. Descarga ambos .srt y ejecuta el script',
          body: 'Pulsa aquí para bajar los dos .srt de una vez, guárdalos junto a tu vídeo original y ejecuta el script .ps1 en PowerShell para obtener los dos MP4 finales.',
        },
      },
    },
    app: {
      notSaved:
        'Este navegador no deja guardar el trabajo. Descarga los .srt antes de cerrar la página.',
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
      tutorial: 'Tutorial',
      languageAria: 'Select language',
      themeAria: 'Select visual theme',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'Dark',
      downloadBoth: 'Download both SRTs',
      downloadedFeedback: 'SRTs downloaded',
    },
    sidebar: {
      youtubeMarks: 'YouTube timestamps',
      srtBlocks: 'SRT cues',
      settingsTitle: 'Generation settings',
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
      lateralAlt: 'SubStudio sidebar illustration',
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
      invalidTime: 'Use HH:MM:SS,mmm, with the start before the end.',
      enAriaPrefix: 'English text for subtitle',
      esAriaPrefix: 'Spanish (Spain) text for subtitle',
      statusReview: 'Review',
      statusOk: 'Good',
    },
    preview: {
      title: 'Subtitle preview',
      subtitle: (videoLabel) =>
        `Load your real video or use the 16:9 simulator to check line breaks and timing with ${videoLabel}.`,
      langGroupAria: 'Preview language',
      langEs: 'Spanish (es-ES)',
      langEn: 'English (en)',
      langDual: 'Dual language',
      loadVideo: 'Load real video (.mp4)',
      changeVideo: 'Change video',
      unloadVideo: 'Unload video',
      videoLoadedHint: 'Playing local video directly in your browser (nothing uploaded)',
      simulatedHint: 'Simulated stage · Load your local .mp4 file to verify real sync',
      dropVideoHint: 'Drop your video file here to preview',
      videoError:
        'This browser cannot play the file. Try an MP4 (H.264). The FFmpeg script may still work with it.',
      muteAria: 'Mute audio',
      unmuteAria: 'Unmute audio',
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
      workDirLabelWin: 'Working folder (optional, e.g. C:\\Videos\\my-video)',
      workDirLabelLinux: 'Working folder (optional, e.g. /home/user/Videos/my-video)',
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
      supportAlt: 'SubStudio FFmpeg guide and support banner',
      step1Part1: 'Save ',
      step1Part2: ' and ',
      step1Part3: ' in the same folder as ',
      step2Part1: 'Open PowerShell in that folder (hold ',
      step2Part2: ' + right-click → "Open in Terminal") and run ',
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
      title: 'Import transcripts or SRT',
      invalid: 'No timestamps were found in one of the texts. Use a YouTube transcript or an SRT file.',
      closeAria: 'Close dialogue',
      enLabel: 'English transcript (.txt or .srt)',
      esLabel: 'Spanish transcript (.txt or .srt)',
      loadFile: 'Load file',
      enPlaceholder: 'Paste the English YouTube transcript here...',
      esPlaceholder: 'Paste the translated Spanish transcript here...',
      restoreDefault: 'Restore the sample',
      cancel: 'Cancel',
      generate: 'Generate subtitles',
      nameLabel: 'File name',
      defaultName: 'subtitles',
    },
    footer: {
      signature: 'Crafted by CroketWorld',
      githubLabel: 'GitHub Repository',
      githubAria: 'Open SubStudio GitHub repository in a new tab',
    },
    tutorial: {
      closeAria: 'Close tutorial',
      prevAria: 'Previous step',
      nextAria: 'Next step',
      finish: 'Finish',
      stepOf: (current, total) => `Step ${current} of ${total}`,
      steps: {
        import: {
          title: '1. Import your transcripts',
          body: 'Load or paste YouTube transcripts (English and Spanish) here. SubStudio automatically strips spoken duration lines and repairs timestamps glued to dialogue.',
        },
        settings: {
          title: '2. Fine-tune timing and formatting',
          body: 'Split long blocks into two-line subtitles, adjust the maximum characters per line, or shift every cue with a global millisecond offset.',
        },
        editor: {
          title: '3. Edit dialogue and timecodes inline',
          body: 'Click any subtitle line or SRT timecode to refine it immediately. The reading column flags cues faster than 24 characters per second.',
        },
        videoLoader: {
          title: '4. Load your real video in Preview',
          body: 'Pick your local .mp4 file (or drag and drop it onto the stage) to test subtitles directly over real video and audio—processed locally with zero uploads.',
        },
        previewStage: {
          title: '5. Verify both languages in real time',
          body: 'Switch between Spanish (es-ES), English, or Dual language, change playback speed, and jump between cues to verify frame-accurate sync.',
        },
        rawSrt: {
          title: '6. Inspect your generated .srt files',
          body: 'Review the final UTF-8 SubRip output for both languages. Copy either file to your clipboard or download them individually.',
        },
        powershell: {
          title: '7. Pick Windows or Linux and configure FFmpeg',
          body: 'Switch between Windows and Linux (pwsh), choose lossless embedded tracks (mov_text) or burned-in subtitles (hardsub), and adjust the FFmpeg path before exporting .ps1.',
        },
        download: {
          title: '8. Download both SRTs and run the script',
          body: 'Use this action to download both .srt files at once, save them next to your source video, and run the .ps1 script in PowerShell to build both MP4 outputs.',
        },
      },
    },
    app: {
      notSaved:
        'This browser does not allow your work to be saved. Download the .srt files before closing the page.',
    },
    diagnostics: {
      fastReading: 'Fast reading speed (>24 ch/s)',
      moreThanTwoLines: 'More than 2 lines',
      longLine: (limit) => `Long line (>${limit} chars)`,
      shortDuration: 'Very short duration (<0.9 s)',
    },
  },
};
