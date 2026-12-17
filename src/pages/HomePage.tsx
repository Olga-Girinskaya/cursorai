import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { useProjects } from '../context/ProjectsContext';
import { DEFAULT_TAB_ID } from '../data/tabTemplate';
import styles from './HomePage.module.css';

export function HomePage() {
  const { state, addProject } = useProjects();
  const navigate = useNavigate();
  const [name, setName] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    const project = addProject(trimmed);
    setName('');
    navigate(`/project/${project.id}/${DEFAULT_TAB_ID}`);
  }

  return (
    <Layout title="Проекты">
      <p className={styles.intro}>
        Выберите проект или создайте новый. У каждого проекта одинаковый набор вкладок и
        секций для QA-оркестрации.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="project-name">
          Новый проект
        </label>
        <div className={styles.formRow}>
          <input
            id="project-name"
            type="text"
            className={styles.input}
            placeholder="Название проекта"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={120}
          />
          <button type="submit" className={styles.submit} disabled={!name.trim()}>
            Создать
          </button>
        </div>
      </form>

      <ul className={styles.list}>
        {state.projects.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              className={styles.projectCard}
              onClick={() => navigate(`/project/${p.id}/${DEFAULT_TAB_ID}`)}
            >
              <span className={styles.projectName}>{p.name}</span>
              <span className={styles.projectMeta}>
                Создан: {new Date(p.createdAt).toLocaleDateString('ru-RU')}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Layout>
  );
}