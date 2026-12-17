import type { Task } from '../types';
import styles from './TaskList.module.css';

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return <p className={styles.empty}>Задачи для этой вкладки пока не заданы.</p>;
  }

  return (
    <ul className={styles.taskList}>
      {tasks.map((task) => (
        <li key={task.id} className={styles.taskItem}>
          <div className={styles.taskHead}>
            <h3 className={styles.taskTitle}>{task.title}</h3>
            <p className={styles.taskDescription}>{task.description}</p>
          </div>
          {task.scenarios.length > 0 ? (
            <ul className={styles.scenarioList} aria-label={`Сценарии: ${task.title}`}>
              {task.scenarios.map((scenario) => (
                <li key={scenario.id} className={styles.scenarioItem}>
                  <span className={styles.scenarioTitle}>{scenario.title}</span>
                  <p className={styles.scenarioDescription}>{scenario.description}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.noScenarios}>Сценарии не добавлены.</p>
          )}
        </li>
      ))}
    </ul>
  );
}