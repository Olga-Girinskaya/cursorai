import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { loadState } from '../storage/projects';
import type { AppState } from '../types';

type ProjectsContextValue = {
  state: AppState;
};

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [state] = useState<AppState>(() => loadState());

  const value = useMemo(() => ({ state }), [state]);

  return (
    <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
  );
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error('useProjects вне ProjectsProvider');
  return ctx;
}