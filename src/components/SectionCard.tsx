import type { RunStatus, Section } from '../types';
import styles from './SectionCard.module.css';

const STATUS_LABELS: Record<RunStatus, string> = {
  idle: 'Не запускалось',
  running: 'Выполняется…',
  success: 'Успешно',
  error: 'Ошибка',
};

function formatTime(iso?: string) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('ru-RU');
  } catch {
    return iso;
  }
}

export function SectionCard({
  section,
  onRun,
  disabled,
}: {
  section: Section;
  onRun: () => void;
  disabled?: boolean;
}) {
  const { lastRun } = section;
  const statusClass =
    lastRun.status === 'idle'
      ? styles.statusIdle
      : lastRun.status === 'running'
        ? styles.statusRunning
        : lastRun.status === 'success'
          ? styles.statusSuccess
          : styles.statusError;

  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{section.title}</h3>
      <p className={styles.description}>{section.description}</p>
      <RunBlock lastRun={lastRun} statusClass={statusClass} />
      <button
        type="button"
        className={styles.runBtn}
        onClick={onRun}
        disabled={disabled || lastRun.status === 'running'}
      >
        Запустить
      </button>
    </article>
  );
}

function RunBlock({
  lastRun,
  statusClass,
}: {
  lastRun: Section['lastRun'];
  statusClass: string;
}) {
  return (
    <div className={styles.runBlock}>
      <span className={styles.runLabel}>Последний запуск</span>
      <span className={`${styles.status} ${statusClass}`}>
        {STATUS_LABELS[lastRun.status]}
      </span>
      {lastRun.message && <p className={styles.message}>{lastRun.message}</p>}
      <time className={styles.time} dateTime={lastRun.updatedAt}>
        {formatTime(lastRun.updatedAt)}
      </time>
    </div>
  );
}