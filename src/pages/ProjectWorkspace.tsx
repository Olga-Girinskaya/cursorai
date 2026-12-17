import { Link, Navigate, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { TabBar } from '../components/TabBar';
import { TaskList } from '../components/TaskList';
import { useProjects } from '../context/ProjectsContext';
import { DEFAULT_TAB_ID, getTabMeta } from '../data/tabTemplate';
import { findProject } from '../storage/projects';
import styles from './ProjectWorkspace.module.css';

export function ProjectWorkspace() {
  const { projectId, tabId } = useParams<{ projectId: string; tabId?: string }>();
  const { state } = useProjects();

  if (!projectId) {
    return <Navigate to="/" replace />;
  }

  const project = findProject(state, projectId);
  if (!project) {
    return (
      <Layout title="Проект не найден">
        <p>
          <Link to="/">Вернуться к списку проектов</Link>
        </p>
      </Layout>
    );
  }

  const activeTabId = tabId ?? DEFAULT_TAB_ID;
  const tab = project.tabs.find((t) => t.id === activeTabId);

  if (!tabId) {
    return <Navigate to={`/project/${projectId}/${DEFAULT_TAB_ID}`} replace />;
  }

  if (!tab || !tab.enabled) {
    const meta = getTabMeta(activeTabId);
    return (
      <Layout
        title={project.name}
        breadcrumbs={[
          { label: 'Проекты', to: '/' },
          { label: project.name },
        ]}
      >
        <TabBar projectId={projectId} tabs={project.tabs} />
        <p className={styles.stub}>
          Вкладка «{meta?.label ?? activeTabId}» пока недоступна (заглушка MVP).
        </p>
      </Layout>
    );
  }

  return (
    <Layout
      title={project.name}
      breadcrumbs={[
        { label: 'Проекты', to: '/' },
        { label: project.name },
        { label: tab.label },
      ]}
    >
      <TabBar projectId={projectId} tabs={project.tabs} />
      <p className={styles.tabHint}>
        Задачи и вложенные сценарии задаются вручную. Автоматического выполнения нет — сценарий
        описывает шаги и ожидания для проверки.
      </p>
      <TaskList tasks={tab.tasks} />
    </Layout>
  );
}