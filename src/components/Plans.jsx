import React from 'react';
import { plans } from '../data';
import PlanCard from './PlanCard';
import { useScrollReveal } from '../useScrollReveal';
import styles from './Plans.module.css';

export default function Plans() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className={styles.section} id="plans">
      <div className={styles.container}>
        <div ref={ref} className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.eyebrow}>Our Plans</span>
          <h2 className={styles.title}>
            Insurance for Every<br />
            <em>Stage of Life</em>
          </h2>
          <p className={styles.subtitle}>
            Four carefully selected ICEA LION plans, each designed to protect your family
            and grow your wealth through Kenya's changing seasons.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
