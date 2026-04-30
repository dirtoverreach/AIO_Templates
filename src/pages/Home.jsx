import { templates } from '../config/templates'
import TemplateCard from '../components/TemplateCard'
import styles from './Home.module.css'

export default function Home({ onSelectTemplate }) {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Professional Web Templates</p>
          <h1 className={styles.headline}>
            A website your customers<br />will actually remember.
          </h1>
          <p className={styles.sub}>
            Hand-crafted templates for real businesses — pick a style, we handle
            the rest. Click any template below to see the full site live.
          </p>
          <a href="#templates" className={styles.heroCta}>
            Browse Templates
          </a>
        </div>
      </section>

      <section id="templates" className={styles.gallery}>
        <div className={styles.galleryInner}>
          <h2 className={styles.sectionTitle}>Available Templates</h2>
          <p className={styles.sectionSub}>
            Click <strong>Preview Template</strong> to see the full site load right here.
          </p>
          <div className={styles.grid}>
            {templates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onSelect={onSelectTemplate}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.why}>
        <div className={styles.whyInner}>
          <h2 className={styles.sectionTitle}>Why Dirt Over Reach?</h2>
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3>Professionally Designed</h3>
              <p>Every template is built to convert visitors into customers — clean, fast, and focused on your business goals.</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                  <path d="M4.93 4.93a10 10 0 0 0 0 14.14"/>
                </svg>
              </div>
              <h3>Fully Customizable</h3>
              <p>We tailor every template to your brand — your colors, your copy, your photos. It launches looking like it was built just for you.</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
              </div>
              <h3>Fast Delivery</h3>
              <p>From approval to launch in days, not months. You pick the template, we handle design, hosting, and setup.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2>Ready to get started?</h2>
          <p>Pick a template above and reach out — we'll get you live fast.</p>
          <a href="mailto:contact@dirtoverreach.com" className={styles.ctaBtn}>
            Contact Us
          </a>
        </div>
      </section>
    </main>
  )
}
