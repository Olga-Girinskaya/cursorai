export type RunStatus = 'idle' | 'running' | 'success' | 'error';

export interface SectionRun {
  status: RunStatus;
  message?: string;
  updatedAt?: string;
}

export interface Section {
  id: string;
  title: string;
  description: string;
  lastRun: SectionRun;
}

export interface TabDefinition {
  id: string;
  label: string;
  enabled: boolean;
  sections: Section[];
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  tabs: TabDefinition[];
}

export interface AppState {
  projects: Project[];
}