export interface Scenario {
  id: string;
  title: string;
  description: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  scenarios: Scenario[];
}

export interface TabDefinition {
  id: string;
  label: string;
  enabled: boolean;
  tasks: Task[];
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  tabs: TabDefinition[];
}

export interface AppState {
  version: 2;
  projects: Project[];
}