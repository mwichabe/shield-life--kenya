import React, { useState } from 'react';
import { faqs } from '../data';
import { useScrollReveal } from '../useScrollReveal';
import styles from './FAQ.module.css';

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${styles.item} ${open ? styles.open : ''}`}>
      <button
        className={styles.question}
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
      >
        <span className={styles.qNum}>{String(index + 1).padStart(2, '0')}</span>
        <span className={styles.qText}>{faq.q}</span>
        <span className={styles.chevron}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>
      <div className={styles.answer} aria-hidden={!open}>
        <p>{faq.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className={styles.section} id="faq">
      <div className={styles.container}>
        <div ref={ref} className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.eyebrow}>Questions</span>
          <h2 className={styles.title}>
            Frequently Asked<br />
            <em>Questions</em>
          </h2>
          <p className={styles.subtitle}>
            Everything you need to know before getting started. Still curious? Just WhatsApp us.
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
