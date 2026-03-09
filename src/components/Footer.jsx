import React from 'react';
import styles from './Footer.module.css';

const WA_NUMBER = '254704858069';
const waLink = `https://wa.me/${WA_NUMBER}`;

const planLinks = [
  { label: 'Endowment With Profits', href: '#plans' },
  { label: 'Whole of Life Plan', href: '#plans' },
  { label: 'InvestSure Plan', href: '#plans' },
  { label: 'Usomi Bora Education', href: '#plans' },
];

const navLinks = [
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Compare Plans', href: '#compare' },
  { label: 'FAQ', href: '#faq' },
];

export default function Footer() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoMark}>SL</span>
              <span className={styles.logoText}>Shield<span>Life</span></span>
            </div>
            <p className={styles.tagline}>
              Authorized ICEA LION agents. Protecting Kenyan families with trusted,
              transparent life insurance — starting from KES 1,000 per month.
            </p>
            <a href={waLink} target="_blank" rel="noreferrer" className={styles.waLink}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.526 5.847L0 24l6.335-1.509A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.012-1.368l-.36-.213-3.732.889.919-3.64-.234-.374A9.772 9.772 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
              </svg>
              +254 704 858 069
            </a>
          </div>

          {/* Plans */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Our Plans</h4>
            <ul>
              {planLinks.map(l => (
                <li key={l.label}>
                  <a href={l.href} onClick={e => scrollTo(e, l.href)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Company</h4>
            <ul>
              {navLinks.map(l => (
                <li key={l.label}>
                  <a href={l.href} onClick={e => scrollTo(e, l.href)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contact</h4>
            <div className={styles.contactInfo}>
              <p>Mon – Sat · 8:00 AM – 6:00 PM EAT</p>
              <a href={`tel:+${WA_NUMBER}`}>📞 +254 704 858 069</a>
              <a href={waLink} target="_blank" rel="noreferrer">💬 WhatsApp</a>
              <p className={styles.disclaimer}>
                Underwritten by ICEA LION Life Assurance Company Ltd.
                Regulated by the Insurance Regulatory Authority of Kenya.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2025 ShieldLife Kenya · <em>We're Better Together 🇰🇪</em></p>
          <p className={styles.legal}>
            This site is for informational purposes only. Plans are subject to ICEA LION terms and conditions.
          </p>
        </div>
      </div>
    </footer>
  );
}
