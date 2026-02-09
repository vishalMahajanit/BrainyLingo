import styles from './Tabs.module.css'
import type { ReactNode } from 'react'

export type TabItem = {
  key: string
  label: string
  icon?: ReactNode
}

export default function Tabs({
  items,
  activeKey,
  onChange,
}: {
  items: TabItem[]
  activeKey: string
  onChange: (key: string) => void
}) {
  return (
    <div className={styles.row} role="tablist" aria-label="Story sections">
      {items.map((t) => {
        const active = t.key === activeKey
        return (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={active}
            className={`${styles.tab} btn ${active ? styles.active : ''}`}
            onClick={() => onChange(t.key)}
          >
            {t.icon ? <span className={styles.icon}>{t.icon}</span> : null}
            <span>{t.label}</span>
          </button>
        )
      })}
    </div>
  )
}

