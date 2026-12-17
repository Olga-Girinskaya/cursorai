import { Navigate, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { SectionCard } from '../components/SectionCard';
import { TabBar } from '../components/TabBar';
import { useProjects } from '../context/ProjectsContext';
import { DEFAULT_TAB_ID, getTabMeta } from '../data/tabTemplate';
import { findProject } from '../storage/projects';
import styles from './ProjectWorkspace.module.css';

export function ProjectWorkspace() {
  const { projectId, tabId } = useParams<{ projectId: string; tabId?: string }>();
  const { state, runSection } = useProjects();

  if (!projectId) {
    return <Navigate to="/" replace />;
  }

  const project = findProject(state, projectId);
  if (!project) {
    return (
      <Layout title="Проект не найден">
        <p>
          <a href="/">Вернуться к списку проектов</a>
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
        Секции ниже — точки запуска AI/ручных сценариев. В MVP кнопка «Запустить» только
        имитирует прогон.
      </p>
      <div className={styles.grid}>
        {tab.sections.map((section) => (
          <SectionCard
            key={section.id}
            section={section}
            onRun={() => runSection(projectId, tab.id, section.id)}
          />
        ))}
      </div>
      {tab.sections.length === 0 && (
        <p className={styles.empty}>На этой вкладке пока нет секций.</p>
      )}
    </Layout>
  );
}