import styles from './TemplateCard.module.css'

export default function TemplateCard({ template, onSelect }) {
  return (
    <article className={styles.card}>
      <div className={styles.thumbnail}>
        <img
          src={template.thumbnail}
          alt={`${template.name} template preview`}
          loading="lazy"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        {template.badge && (
          <span className={styles.badge}>{template.badge}</span>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{template.name}</h3>
        <p className={styles.tagline}>{template.tagline}</p>
        <p className={styles.description}>{template.description}</p>
      </div>

      <div className={styles.footer}>
        <button
          className={styles.previewBtn}
          onClick={() => onSelect(template)}
          aria-label={`Preview ${template.name} template`}
        >
          Preview Template
        </button>
      </div>
    </article>
  )
}
