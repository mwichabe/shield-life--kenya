import React, { useEffect, useState } from 'react';
import styles from './Hero.module.css';

const WA_NUMBER = '254704858069';
const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

const stats = [
  { value: '50K+', label: 'Protected Families' },
  { value: '4', label: 'Premium Plans' },
  { value: '15%', label: 'Tax Relief' },
  { value: '24h', label: 'Response Time' },
];

const rotatingWords = ['Legacy', 'Future', 'Family', 'Dream', 'Wealth'];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex(i => (i + 1) % rotatingWords.length);
        setVisible(true);
      }, 300);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const scrollToPlans = (e) => {
    e.preventDefault();
    document.querySelector('#plans')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero} id="home">
      {/* Ambient background */}
      <div className={styles.ambientBg}>
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
        <div className={styles.gridOverlay} />
      </div>

      <div className={styles.inner}>
        <div className={styles.content}>
          {/* Badge */}
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Authorized ICEA LION Agents · Kenya
          </div>

          {/* Headline */}
          <h1 className={styles.headline}>
            Protect Your
            <br />
            <span className={styles.highlight}>
              <span className={`${styles.rotatingWord} ${visible ? styles.show : styles.hide}`}>
                {rotatingWords[wordIndex]}
              </span>
            </span>
            <br />
            <span className={styles.headlineLight}>Starting Today.</span>
          </h1>

          <p className={styles.subtext}>
            Premium life insurance plans for Kenyan families — grow your wealth, 
            secure your children's education, and protect everything that matters. 
            Starting from just <strong>KES 1,000 per month.</strong>
          </p>

          <div className={styles.ctas}>
            <button onClick={scrollToPlans} className={styles.primaryCta}>
              Explore Our Plans
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7v10"/>
              </svg>
            </button>
            <a
              href={waLink('Hello! I want to learn more about your insurance plans.')}
              target="_blank"
              rel="noreferrer"
              className={styles.waCta}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.526 5.847L0 24l6.335-1.509A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.012-1.368l-.36-.213-3.732.889.919-3.64-.234-.374A9.772 9.772 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Stats row */}
          <div className={styles.stats}>
            {stats.map((s, i) => (
              <React.Fragment key={s.label}>
                {i > 0 && <div className={styles.statDivider} />}
                <div className={styles.stat} style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Visual panel */}
        <div className={styles.visual}>
          <div className={styles.cardFloat}>
            {/* Main card */}
            <div className={styles.mainCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardDots}>
                  <span /><span /><span />
                </div>
                <span className={styles.cardTitle}>Policy Overview</span>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.planRow}>
                  <span className={styles.planDot} style={{background: 'var(--accent-gold)'}} />
                  <span>Endowment</span>
                  <strong>Active</strong>
                </div>
                <div className={styles.planRow}>
                  <span className={styles.planDot} style={{background: 'var(--accent-navy)'}} />
                  <span>Whole of Life</span>
                  <strong>Active</strong>
                </div>
                <div className={styles.planRow}>
                  <span className={styles.planDot} style={{background: 'var(--accent-green)'}} />
                  <span>InvestSure</span>
                  <strong>+8.4%</strong>
                </div>
                <div className={styles.progressSection}>
                  <div className={styles.progressLabel}>
                    <span>Portfolio Growth</span>
                    <span>78%</span>
                  </div>
                  <div className={styles.progressTrack}>
                    <div className={styles.progressFill} style={{ '--fill': '78%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className={`${styles.floatBadge} ${styles.badge1}`}>
              ✅ Tax-Free Payout
            </div>
            <div className={`${styles.floatBadge} ${styles.badge2}`}>
              🛡 Covered from Day 1
            </div>
            <div className={`${styles.floatBadge} ${styles.badge3}`}>
              📈 Capital Guaranteed
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint}>
        <div className={styles.scrollDot} />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
