import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import {
  createProject,
  loadState,
  saveState,
  updateSectionRun,
} from '../storage/projects';
import type { AppState, Project, SectionRun } from '../types';

type ProjectsContextValue = {
  state: AppState;
  addProject: (name: string) => Project;
  runSection: (projectId: string, tabId: string, sectionId: string) => void;
};

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

let cachedState: AppState = loadState();
const listeners = new Set<() => void>();

function emitChange() {
  for (const l of listeners) l();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): AppState {
  return cachedState;
}

function setState(next: AppState) {
  cachedState = next;
  saveState(next);
  emitChange();
}

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const addProject = useCallback((name: string) => {
    const project = createProject(name);
    setState({ projects: [...cachedState.projects, project] });
    return project;
  }, []);

  const runSection = useCallback(
    (projectId: string, tabId: string, sectionId: string) => {
      const running: SectionRun = {
        status: 'running',
        message: 'Запуск…',
        updatedAt: new Date().toISOString(),
      };
      setState(updateSectionRun(cachedState, projectId, tabId, sectionId, running));

      window.setTimeout(() => {
        const done: SectionRun = {
          status: 'success',
          message: 'Заглушка: агент не подключён. Симуляция завершена.',
          updatedAt: new Date().toISOString(),
        };
        setState(updateSectionRun(cachedState, projectId, tabId, sectionId, done));
      }, 1200);
    },
    [],
  );

  const value = useMemo(
    () => ({ state, addProject, runSection }),
    [state, addProject, runSection],
  );

  return (
    <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
  );
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error('useProjects вне ProjectsProvider');
  return ctx;
}