import React from 'react';
import styles from './CTABanner.module.css';

const WA_NUMBER = '254704858069';
const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hello! I am ready to get started with an insurance plan. Can you help me choose the right one?')}`;

export default function CTABanner() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.bg}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.gridLines} />
      </div>
      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.content}>
            <span className={styles.eyebrow}>🇰🇪 Ready to Start?</span>
            <h2 className={styles.title}>
              Protect Your Family<br />
              <em>Starting Today</em>
            </h2>
            <p className={styles.text}>
              One conversation is all it takes. Message us on WhatsApp and we will help you
              find the perfect plan — no hard sell, no pressure, just clarity.
            </p>
            <div className={styles.actions}>
              <a href={waLink} target="_blank" rel="noreferrer" className={styles.waBtn}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.526 5.847L0 24l6.335-1.509A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.012-1.368l-.36-.213-3.732.889.919-3.64-.234-.374A9.772 9.772 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
                </svg>
                Chat on WhatsApp
              </a>
              <a href={`tel:+${WA_NUMBER}`} className={styles.callBtn}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 010 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14z"/>
                </svg>
                +254 704 858 069
              </a>
            </div>
          </div>

          {/* Decorative card */}
          <div className={styles.decorCard}>
            <div className={styles.dcTop}>
              <span className={styles.dcIcon}>🛡️</span>
              <div>
                <div className={styles.dcName}>Your Coverage</div>
                <div className={styles.dcStatus}>Active & Protected</div>
              </div>
            </div>
            <div className={styles.dcList}>
              <div className={styles.dcRow}><span>Life Cover</span><span className={styles.green}>✓ Active</span></div>
              <div className={styles.dcRow}><span>Tax Relief</span><span className={styles.green}>15% Applied</span></div>
              <div className={styles.dcRow}><span>Family Protected</span><span className={styles.green}>✓ Yes</span></div>
            </div>
            <div className={styles.dcFooter}>Start from just KES 1,000/mo</div>
          </div>
        </div>
      </div>
    </section>
  );
}
