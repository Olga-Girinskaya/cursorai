import { SEED_PROJECTS, createProjectTabs } from '../data/tabTemplate';
import type { AppState, Project } from '../types';

const STORAGE_KEY = 'qa-hub:v2';

function seedProjects(): Project[] {
  const tabs = createProjectTabs();
  return SEED_PROJECTS.map((seed, i) => ({
    id: seed.id,
    name: seed.name,
    createdAt: new Date(Date.now() - (SEED_PROJECTS.length - i) * 86400000).toISOString(),
    tabs: tabs.map((tab) => ({
      ...tab,
      tasks: tab.tasks.map((task) => ({
        ...task,
        scenarios: task.scenarios.map((s) => ({ ...s })),
      })),
    })),
  }));
}

function initialState(): AppState {
  return { version: 2, projects: seedProjects() };
}

function isValidState(parsed: unknown): parsed is AppState {
  if (!parsed || typeof parsed !== 'object') return false;
  const o = parsed as AppState;
  return o.version === 2 && Array.isArray(o.projects) && o.projects.length > 0;
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = initialState();
      saveState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!isValidState(parsed)) {
      const initial = initialState();
      saveState(initial);
      return initial;
    }
    return parsed;
  } catch {
    const initial = initialState();
    saveState(initial);
    return initial;
  }
}

export function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function findProject(state: AppState, projectId: string): Project | undefined {
  return state.projects.find((p) => p.id === projectId);
}