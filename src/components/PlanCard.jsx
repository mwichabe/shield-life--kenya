import React, { useState } from 'react';
import styles from './PlanCard.module.css';

const WA_NUMBER = '254704858069';

export default function PlanCard({ plan, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(plan.waLink)}`;

  const tagColors = {
    gold: { bg: 'var(--accent-gold)', text: '#fff' },
    navy: { bg: 'var(--accent-navy)', text: '#fff' },
    green: { bg: 'var(--accent-green)', text: '#fff' },
    amber: { bg: '#b45309', text: '#fff' },
  };

  const tc = tagColors[plan.tagColor] || tagColors.gold;

  return (
    <div
      className={`${styles.card} ${plan.featured ? styles.featured : ''}`}
      style={{ animationDelay: `${delay}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top accent line */}
      <div className={styles.topLine} style={{ '--plan-accent': plan.accent }} />

      {/* Tag */}
      <span
        className={styles.tag}
        style={{ background: tc.bg, color: tc.text }}
      >
        {plan.tag}
      </span>

      {/* Icon + Name */}
      <div className={styles.header}>
        <div
          className={styles.iconWrap}
          style={{ '--plan-accent': plan.accent, background: `${plan.accent}18` }}
        >
          <span className={styles.icon} style={{ color: plan.accent }}>
            {plan.icon}
          </span>
        </div>
        <div>
          <h3 className={styles.name}>{plan.name}</h3>
          <p className={styles.tagline}>{plan.tagline}</p>
        </div>
      </div>

      <p className={styles.description}>{plan.description}</p>

      {/* Features */}
      <ul className={styles.features}>
        {plan.features.map((f, i) => (
          <li key={i} className={styles.feature}>
            <span className={styles.check} style={{ color: plan.accent }}>✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.pricing}>
          <span className={styles.from}>From</span>
          <span className={styles.price} style={{ color: plan.accent }}>
            {plan.minPremium}
          </span>
          <span className={styles.freq}>{plan.frequency}</span>
        </div>
        <div className={styles.term}>
          <span className={styles.termIcon}>⏱</span>
          {plan.term}
        </div>
      </div>

      <a href={waLink} target="_blank" rel="noreferrer" className={styles.inquireBtn}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.526 5.847L0 24l6.335-1.509A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.012-1.368l-.36-.213-3.732.889.919-3.64-.234-.374A9.772 9.772 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
        </svg>
        Inquire on WhatsApp
      </a>
    </div>
  );
}
