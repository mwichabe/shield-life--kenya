import React from 'react';
import { useScrollReveal } from '../useScrollReveal';
import styles from './CompareTable.module.css';

const rows = [
  { label: 'Min. Monthly Premium', values: ['KES 2,000', 'KES 1,000', 'KES 10,000', 'KES 2,000'] },
  { label: 'Policy Term', values: ['10–20 years', 'Lifetime', '5–10 years', '8+ years'] },
  { label: 'Life Cover', values: ['✅ Full', '✅ Lifetime', '✅ KES 150K', '✅ Full'] },
  { label: 'Investment Growth', values: ['✅ Bonuses', '—', '✅ 4–12%', '✅ Yes'] },
  { label: 'Capital Guarantee', values: ['—', '—', '✅ Yes', '—'] },
  { label: 'Tax Relief (15%)', values: ['✅', '✅', '✅ (10yr+)', '✅'] },
  { label: 'Policy Loan', values: ['✅ Year 3+', '—', '—', '—'] },
  { label: 'No Medical Exam', values: ['Some cases', '✅ Up to 5M', '✅', '✅'] },
  { label: 'Premium Waiver', values: ['✅ Riders', '—', '—', '✅ Built-in'] },
  { label: 'Best For', values: ['Savings goals', 'Family protection', 'Investment', "Child's education"] },
];

const headers = ['Endowment', 'Whole of Life', 'InvestSure', 'Usomi Bora'];
const featured = 0; // Endowment is most popular

export default function CompareTable() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className={styles.section} id="compare">
      <div className={styles.container}>
        <div ref={ref} className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.eyebrow}>Side by Side</span>
          <h2 className={styles.title}>
            Compare All<br />
            <em>Four Plans</em>
          </h2>
          <p className={styles.subtitle}>
            Not sure which plan is right for you? This table makes it easy to spot the differences.
          </p>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.labelCell}>Feature</th>
                {headers.map((h, i) => (
                  <th
                    key={h}
                    className={`${styles.headCell} ${i === featured ? styles.featuredHead : ''}`}
                  >
                    {i === featured && <span className={styles.popularBadge}>★ Most Popular</span>}
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={row.label} className={ri % 2 === 0 ? styles.even : ''}>
                  <td className={styles.labelCell}>{row.label}</td>
                  {row.values.map((val, vi) => (
                    <td
                      key={vi}
                      className={`${styles.valueCell} ${vi === featured ? styles.featuredCol : ''}`}
                    >
                      <span className={val.startsWith('✅') ? styles.yes : val === '—' ? styles.no : ''}>
                        {val}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
