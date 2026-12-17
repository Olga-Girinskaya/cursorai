import { createProjectTabs } from '../data/tabTemplate';
import type { AppState, Project, SectionRun } from '../types';

const STORAGE_KEY = 'qa-hub:v1';

function demoProjects(): Project[] {
  const names = ['Портал биллинга', 'Мобильное API', 'Админка контента'];
  return names.map((name, i) => ({
    id: `demo-${i + 1}`,
    name,
    createdAt: new Date(Date.now() - (i + 1) * 86400000).toISOString(),
    tabs: createProjectTabs(),
  }));
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial: AppState = { projects: demoProjects() };
      saveState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed.projects?.length) {
      const initial: AppState = { projects: demoProjects() };
      saveState(initial);
      return initial;
    }
    return parsed;
  } catch {
    const initial: AppState = { projects: demoProjects() };
    saveState(initial);
    return initial;
  }
}

export function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function createProject(name: string): Project {
  return {
    id: crypto.randomUUID(),
    name: name.trim(),
    createdAt: new Date().toISOString(),
    tabs: createProjectTabs(),
  };
}

export function updateSectionRun(
  state: AppState,
  projectId: string,
  tabId: string,
  sectionId: string,
  lastRun: SectionRun,
): AppState {
  return {
    projects: state.projects.map((p) => {
      if (p.id !== projectId) return p;
      return {
        ...p,
        tabs: p.tabs.map((tab) => {
          if (tab.id !== tabId) return tab;
          return {
            ...tab,
            sections: tab.sections.map((sec) =>
              sec.id === sectionId ? { ...sec, lastRun } : sec,
            ),
          };
        }),
      };
    }),
  };
}

export function findProject(state: AppState, projectId: string): Project | undefined {
  return state.projects.find((p) => p.id === projectId);
}