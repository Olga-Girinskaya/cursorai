import { Link } from 'react-router-dom';
import styles from './Layout.module.css';

export function Layout({
  children,
  title,
  breadcrumbs,
  showDefaultTagline = true,
}: {
  children: React.ReactNode;
  title?: string;
  breadcrumbs?: { label: string; to?: string }[];
  showDefaultTagline?: boolean;
}) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          CursorAI
        </Link>
        {showDefaultTagline && (
          <span className={styles.tagline}>QA-ассистент для проектов UCP и HERMES</span>
        )}
      </header>
      <main className={styles.main}>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className={styles.breadcrumbs} aria-label="Навигация">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className={styles.crumb}>
                {crumb.to ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
                {i < breadcrumbs.length - 1 && (
                  <span className={styles.sep} aria-hidden>
                    /
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}
        {title && <h1 className={styles.pageTitle}>{title}</h1>}
        {children}
      </main>
    </div>
  );
}