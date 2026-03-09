import React from 'react';
import { testimonials } from '../data';
import { useScrollReveal } from '../useScrollReveal';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div ref={ref} className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.eyebrow}>Real Stories</span>
          <h2 className={styles.title}>
            Real People,<br />
            <em>Real Peace of Mind</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`${styles.card} ${t.featured ? styles.featured : ''}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className={styles.stars}>
                {'★'.repeat(t.rating)}
              </div>
              <blockquote className={styles.quote}>
                "{t.text}"
              </blockquote>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initials}</div>
                <div className={styles.authorInfo}>
                  <strong>{t.name}</strong>
                  <span>{t.location} · {t.plan}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
