import { useEffect, useRef } from 'react'
import styles from './TemplateViewer.module.css'

export default function TemplateViewer({ template, onClose }) {
  const iframeRef = useRef(null)

  // Lazy-load: only set src after mount so network request fires on selection
  useEffect(() => {
    iframeRef.current.src = template.url
  }, [template.url])

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Prevent body scroll while viewer is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={`${template.name} template preview`}>
      <div className={styles.topBar}>
        <span className={styles.templateName}>{template.name}</span>

        <div className={styles.actions}>
          <a
            href={template.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.visitBtn}
          >
            Visit Full Site
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M6.5 1H2a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5a.5.5 0 0 0-1 0V14H2V2h4.5a.5.5 0 0 0 0-1Z"/>
              <path d="M15.5.5h-5a.5.5 0 0 0 0 1h3.793L8.146 7.646a.5.5 0 0 0 .708.708L15 2.207V6a.5.5 0 0 0 1 0V1a.5.5 0 0 0-.5-.5Z"/>
            </svg>
          </a>

          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close preview"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M4.293 4.293a1 1 0 0 1 1.414 0L10 8.586l4.293-4.293a1 1 0 1 1 1.414 1.414L11.414 10l4.293 4.293a1 1 0 0 1-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 0 1-1.414-1.414L8.586 10 4.293 5.707a1 1 0 0 1 0-1.414Z"/>
            </svg>
          </button>
        </div>
      </div>

      <iframe
        ref={iframeRef}
        className={styles.iframe}
        title={template.name}
        allow="fullscreen"
      />
    </div>
  )
}
