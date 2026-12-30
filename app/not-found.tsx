import type { Metadata } from 'next';
import { ArticleShell } from '@/components/notes/article-shell';
import styles from '@/components/notes/article.module.css';

export const metadata: Metadata = {
  title: 'Page not found | Raif Mondal',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <ArticleShell>
      <header className={styles.head}>
        <h1 className={styles.title}>This piece is missing.</h1>
        <p className={styles.dek}>The link may be old, or mistyped. Everything I have published starts on the front page.</p>
        <p className={styles.dek}>
          <a href="/" className={styles.source}>
            Go to the front page
          </a>
        </p>
      </header>
    </ArticleShell>
  );
}
