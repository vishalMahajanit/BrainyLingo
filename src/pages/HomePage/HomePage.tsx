import { useEffect, useMemo, useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import StoryCard from '../../components/StoryCard/StoryCard'
import { type ApiStory, getStories } from '../../services/scienceFictionApi'
import styles from './HomePage.module.css'

type FilterKey = 'all' | 'new' | 'progress' | 'completed'

function normalizeFilter(story: ApiStory): FilterKey {
  const s = (story.Status ?? '').toLowerCase()
  if (s.includes('complete')) return 'completed'
  if (s.includes('progress')) return 'progress'
  return 'new'
}

export default function HomePage() {
  const [stories, setStories] = useState<ApiStory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<FilterKey>('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)
    getStories()
      .then((data) => {
        if (!alive) return
        setStories(Array.isArray(data) ? data : [])
      })
      .catch((e: unknown) => {
        if (!alive) return
        setError(e instanceof Error ? e.message : 'Failed to load stories')
      })
      .finally(() => {
        if (!alive) return
        setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  const filtered = useMemo(() => {
    if (filter === 'all') return stories
    return stories.filter((s) => normalizeFilter(s) === filter)
  }, [stories, filter])

  const pageSize = 8
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const start = (currentPage - 1) * pageSize
  const pageItems = filtered.slice(start, start + pageSize)

  const onSetFilter = (f: FilterKey) => {
    setFilter(f)
    setPage(1)
  }

  return (
    <div className={styles.wrap}>
      <Navbar />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroTitle}>Science Fiction Stories</div>

          <div className={styles.filters}>
            <button className={`btn ${styles.filterBtn}`} onClick={() => onSetFilter('new')} type="button">
              <span className="pillDot">A</span> New
            </button>
            <button className={`btn ${styles.filterBtn}`} onClick={() => onSetFilter('progress')} type="button">
              <span className="pillDot">IP</span> In Progress
            </button>
            <button className={`btn ${styles.filterBtn}`} onClick={() => onSetFilter('completed')} type="button">
              <span className="pillDot">C</span> Completed
            </button>
            <button className={`btn ${styles.clearBtn}`} onClick={() => onSetFilter('all')} type="button">
              Clear All
            </button>
          </div>
        </div>
      </section>

      <main className={`container ${styles.main}`}>
        {loading && <div className={styles.state}>Loading stories…</div>}
        {error && <div className={styles.state}>Error: {error}</div>}
        {!loading && !error && (
          <>
            <div className={styles.grid}>
              {pageItems.map((s) => (
                <StoryCard key={s._id} story={s} />
              ))}
            </div>

            <div className={styles.pager}>
              <button
                type="button"
                className={`btn ${styles.pagerBtn}`}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
              >
                ‹ Previous
              </button>
              <div className={styles.pageText}>
                Page {currentPage} / {pageCount}
              </div>
              <button
                type="button"
                className={`btn ${styles.pagerBtn}`}
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                disabled={currentPage >= pageCount}
              >
                Next ›
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

