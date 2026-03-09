import React from 'react';
import { useScrollReveal } from '../useScrollReveal';
import styles from './HowItWorks.module.css';

const WA_NUMBER = '254704858069';
const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hello! I want to get started with an insurance plan. Can you help me?')}`;

const steps = [
  {
    number: '01',
    icon: '💬',
    title: 'Chat With Us',
    text: 'Message us on WhatsApp. Tell us your goals, income level, and family situation. No forms, no jargon — just a genuine conversation.',
    duration: '~5 minutes',
  },
  {
    number: '02',
    icon: '📋',
    title: 'Pick Your Plan',
    text: "We'll match you with the right ICEA LION plan, explain all features clearly in Swahili or English, and answer every question you have.",
    duration: '~15 minutes',
  },
  {
    number: '03',
    icon: '✍️',
    title: 'Complete Application',
    text: 'Fill in a simple form (online or paper). No medical exam required for most plans. We handle the submission with ICEA LION directly.',
    duration: '~20 minutes',
  },
  {
    number: '04',
    icon: '🛡️',
    title: 'Covered Immediately',
    text: 'Pay your first premium and your coverage is active that same day. Your family is protected from the moment you press send.',
    duration: 'Instant',
  },
];

export default function HowItWorks() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className={styles.section} id="how-it-works">
      <div className={styles.container}>
        <div ref={ref} className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.eyebrow}>Simple Process</span>
          <h2 className={styles.title}>
            Covered in Under<br />
            <em>One Hour</em>
          </h2>
          <p className={styles.subtitle}>
            Getting insured should not be complicated. Here is exactly how we get you protected — step by step.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={styles.step}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className={styles.stepLeft}>
                <div className={styles.stepNum}>{step.number}</div>
                {i < steps.length - 1 && <div className={styles.connector} />}
              </div>
              <div className={styles.stepRight}>
                <div className={styles.stepCard}>
                  <div className={styles.stepIcon}>{step.icon}</div>
                  <div className={styles.stepContent}>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepText}>{step.text}</p>
                    <span className={styles.duration}>⏱ {step.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <p className={styles.ctaNote}>Ready? Start right now — it's completely free to ask.</p>
          <a href={waLink} target="_blank" rel="noreferrer" className={styles.ctaBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.526 5.847L0 24l6.335-1.509A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.012-1.368l-.36-.213-3.732.889.919-3.64-.234-.374A9.772 9.772 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
            </svg>
            Start on WhatsApp Now
          </a>
        </div>
      </div>
    </section>
  );
}
