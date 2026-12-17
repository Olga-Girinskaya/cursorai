import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { useProjects } from '../context/ProjectsContext';
import { DEFAULT_TAB_ID } from '../data/tabTemplate';
import styles from './HomePage.module.css';

export function HomePage() {
  const { state } = useProjects();
  const navigate = useNavigate();

  return (
    <Layout showDefaultTagline={false}>
      <header className={styles.hero}>
        <h1 className={styles.heroTitle}>QA-ассистент для проектов UCP и HERMES</h1>
        <p className={styles.heroSubtitle}>
          Единая платформа для подготовки данных, запуска проверок и ускорения тестирования.
        </p>
      </header>

      <h2 className={styles.sectionTitle}>Проекты</h2>
      <p className={styles.intro}>
        Выберите проект. На вкладках — список задач; у каждой задачи свои сценарии. Всё
        настраивается сценариями, без автоматического запуска.
      </p>

      <ul className={styles.list}>
        {state.projects.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              className={styles.projectCard}
              onClick={() => navigate(`/project/${p.id}/${DEFAULT_TAB_ID}`)}
            >
              <span className={styles.projectName}>{p.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </Layout>
  );
}