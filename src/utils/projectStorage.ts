import type { EditedEntries, GenerationOptions, PowerShellOptions, SubtitleCue } from './srtEngine';

/** Everything needed to continue after closing the page. It stays in this browser. */
export interface SavedProject {
  enRaw: string;
  esRaw: string;
  name: string;
  options: GenerationOptions;
  psOptions: PowerShellOptions;
  edits: EditedEntries;
}

const PROJECT_STORAGE_KEY = 'substudio_project_v1';

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** True if every field of the reference exists with the same type. */
const matches = (value: unknown, reference: object): boolean =>
  isObject(value) &&
  Object.entries(reference).every(([key, sample]) => typeof value[key] === typeof sample);

const CUE_SAMPLE: Partial<SubtitleCue> = {
  id: '',
  entryId: '',
  sourceTimestamp: '',
  startMs: 0,
  endMs: 0,
  enText: '',
  esText: '',
};

const areCues = (value: unknown) =>
  Array.isArray(value) && value.every((cue) => matches(cue, CUE_SAMPLE));

/** Reads a saved project. Returns null if there is none or it is damaged. */
export function parseSavedProject(json: string | null, defaults: SavedProject): SavedProject | null {
  if (!json) return null;
  try {
    const data: unknown = JSON.parse(json);
    if (!matches(data, defaults)) return null;
    const project = data as SavedProject;
    const valid =
      matches(project.options, defaults.options) &&
      matches(project.psOptions, defaults.psOptions) &&
      ['windows', 'linux'].includes(project.psOptions.platform) &&
      ['softsub', 'hardsub'].includes(project.psOptions.embedMode) &&
      isObject(project.edits) &&
      Object.values(project.edits).every(
        (edit) => matches(edit, { offsetMs: 0 }) && areCues(edit.original) && areCues(edit.cues)
      );
    return valid ? project : null;
  } catch {
    return null;
  }
}

export function loadProject(defaults: SavedProject): SavedProject | null {
  try {
    return parseSavedProject(window.localStorage.getItem(PROJECT_STORAGE_KEY), defaults);
  } catch {
    return null;
  }
}

/** Returns false if the browser does not let the page save (private mode or no space left). */
export function saveProject(project: SavedProject): boolean {
  try {
    window.localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(project));
    return true;
  } catch {
    return false;
  }
}
