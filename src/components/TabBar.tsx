import { NavLink } from 'react-router-dom';
import type { TabDefinition } from '../types';
import styles from './TabBar.module.css';

export function TabBar({
  projectId,
  tabs,
}: {
  projectId: string;
  tabs: TabDefinition[];
}) {
  return (
    <div className={styles.wrapper} role="tablist" aria-label="Вкладки проекта">
      {tabs.map((tab) => {
        const to = `/project/${projectId}/${tab.id}`;
        if (!tab.enabled) {
          return (
            <span
              key={tab.id}
              className={styles.tabDisabled}
              title="Скоро"
              role="tab"
              aria-disabled
            >
              {tab.label}
            </span>
          );
        }
        return (
          <NavLink
            key={tab.id}
            to={to}
            className={({ isActive }) =>
              isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab
            }
            role="tab"
          >
            {tab.label}
          </NavLink>
        );
      })}
    </div>
  );
}