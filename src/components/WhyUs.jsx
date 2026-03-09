import React from 'react';
import { useScrollReveal } from '../useScrollReveal';
import styles from './WhyUs.module.css';

const reasons = [
  {
    icon: '⚡',
    title: 'Fast & Simple Process',
    text: 'No intimidating paperwork or confusing jargon. We guide you from plan selection to first payment, usually in a single WhatsApp conversation.',
  },
  {
    icon: '🔐',
    title: 'Capital Never at Risk',
    text: 'InvestSure guarantees your contributions are returned in full even in the worst market — every shilling you put in is protected.',
  },
  {
    icon: '💬',
    title: 'WhatsApp-First Support',
    text: 'Got a question at 9pm? Message us. We prioritize being genuinely reachable, in Swahili or English, when you need us.',
  },
  {
    icon: '🧾',
    title: 'Maximize Your Tax Relief',
    text: 'Every qualifying policy earns you a 15% tax relief — we help you claim it through your employer or KRA to maximize your benefit.',
  },
  {
    icon: '🌱',
    title: 'Coverage from Day 1',
    text: 'Once your first premium is paid, your family is fully covered immediately — no waiting periods, no hidden conditions.',
  },
  {
    icon: '🏦',
    title: 'ICEA LION Backed',
    text: 'All policies are underwritten by ICEA LION, one of Kenya\'s most trusted insurers, regulated by the IRA for your total peace of mind.',
  },
];

export default function WhyUs() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className={styles.section} id="why-us">
      <div className={styles.container}>
        <div ref={ref} className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.eyebrow}>Why Choose Us</span>
          <h2 className={styles.title}>
            We Put You First,<br />
            <em>Always</em>
          </h2>
          <p className={styles.subtitle}>
            We are authorized ICEA LION agents who simplify insurance — making it
            accessible, transparent, and truly useful for Kenyan families.
          </p>
        </div>

        <div className={styles.grid}>
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={styles.card}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className={styles.iconBox}>{r.icon}</div>
              <h3 className={styles.cardTitle}>{r.title}</h3>
              <p className={styles.cardText}>{r.text}</p>
            </div>
          ))}
        </div>

        {/* Trust banner */}
        <div className={styles.trustBanner}>
          <div className={styles.trustStat}>
            <span className={styles.trustNum}>50,000+</span>
            <span className={styles.trustLabel}>Families Protected</span>
          </div>
          <div className={styles.trustDivider} />
          <div className={styles.trustStat}>
            <span className={styles.trustNum}>KES 2B+</span>
            <span className={styles.trustLabel}>Claims Paid Out</span>
          </div>
          <div className={styles.trustDivider} />
          <div className={styles.trustStat}>
            <span className={styles.trustNum}>30+</span>
            <span className={styles.trustLabel}>Years of Trust</span>
          </div>
          <div className={styles.trustDivider} />
          <div className={styles.trustStat}>
            <span className={styles.trustNum}>IRA</span>
            <span className={styles.trustLabel}>Fully Regulated</span>
          </div>
        </div>
      </div>
    </section>
  );
}
