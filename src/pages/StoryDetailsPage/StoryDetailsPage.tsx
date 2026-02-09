import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Tabs from '../../components/Tabs/Tabs'
import { type ApiStory, getImageUrl, getPrimaryImage, getStoryById } from '../../services/scienceFictionApi'
import styles from './StoryDetailsPage.module.css'

type TabKey = 'word' | 'adventure' | 'brain'

export default function StoryDetailsPage() {
  const { id } = useParams()
  const [story, setStory] = useState<ApiStory | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [tab, setTab] = useState<TabKey>('word')

  useEffect(() => {
    if (!id) return
    let alive = true
    setLoading(true)
    setError(null)
    getStoryById(id)
      .then((d) => {
        if (!alive) return
        setStory(d)
      })
      .catch((e: unknown) => {
        if (!alive) return
        setError(e instanceof Error ? e.message : 'Failed to load story')
      })
      .finally(() => {
        if (!alive) return
        setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [id])

  const title = story?.Title || story?.Storyadvenure?.Storytitle || 'Story'
  const subtitle = 'The Lost City of Future Earth'
  const heroImage = story ? getPrimaryImage(story) : undefined

  const tabs = useMemo(
    () => [
      { key: 'word', label: 'Word Explorer', icon: '🔎' },
      { key: 'adventure', label: 'Story Adventure', icon: '🛰️' },
      { key: 'brain', label: 'Brain Quest', icon: '❓' },
    ],
    [],
  )

  return (
    <div className={styles.wrap}>
      <Navbar />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.topRow}>
            <Link to="/" className={styles.back}>
              ‹ Back
            </Link>
          </div>

          <div className={styles.h1}>
            <span className={styles.subtle}>{subtitle.split(' ')[0]} </span>
            {subtitle.replace(`${subtitle.split(' ')[0]} `, '')}
          </div>
          <div className={styles.h2}>{title}</div>

          <Tabs items={tabs} activeKey={tab} onChange={(k) => setTab(k as TabKey)} />
          <div className={styles.helperText}>
            Drag Pictures to the matching Words, light up correct pairs, shake for a retry
          </div>
        </div>
      </section>

      <main className={`container ${styles.main}`}>
        {loading && <div className={styles.state}>Loading story…</div>}
        {error && <div className={styles.state}>Error: {error}</div>}
        {!loading && !error && story && (
          <div className={styles.content}>
            <aside className={`${styles.side} glass`}>
              <div className={styles.sideHeader}>Correction <span className={styles.noun}>(Noun)</span></div>
              <div className={styles.sideBody}>
                <div className={styles.sideCopy}>
                  {story.Wordexplore?.[0]?.Storyitext ||
                    'This story is about a city where we assume that a city known as is available.'}
                </div>
                <div className={styles.sideImage}>
                  {heroImage ? <img src={getImageUrl(heroImage)} alt={title} /> : <div className={styles.phImg} />}
                </div>

                <div className={styles.meta}>
                  <div>
                    <span className={styles.metaLabel}>Synonyms:</span>{' '}
                    <span className={styles.metaVal}>{story.Wordexplore?.[0]?.Synonyms || '—'}</span>
                  </div>
                  <div>
                    <span className={styles.metaLabel}>Antonyms:</span>{' '}
                    <span className={styles.metaVal}>{story.Wordexplore?.[0]?.Antonyms || '—'}</span>
                  </div>
                </div>
              </div>
              <div className={styles.sideNav}>
                <button type="button" className={`btn ${styles.circleBtn}`} aria-label="Previous">
                  ‹
                </button>
                <button type="button" className={`btn ${styles.circleBtn}`} aria-label="Next">
                  ›
                </button>
              </div>
            </aside>

            <section className={styles.panel}>
              {tab === 'word' && <WordExplorer story={story} />}
              {tab === 'adventure' && <StoryAdventure story={story} />}
              {tab === 'brain' && <BrainQuest story={story} />}
            </section>
          </div>
        )}
      </main>
    </div>
  )
}

function WordExplorer({ story }: { story: ApiStory }) {
  const items = story.Wordexplore ?? []
  return (
    <div className={styles.grid}>
      {items.length === 0 ? (
        <div className={styles.empty}>No word explorer content available.</div>
      ) : (
        items.map((w) => {
          const img = w.Storyimage?.[0]
          return (
            <div key={w._id || w.Storytitle} className={`${styles.smallCard} glass`}>
              <div className={styles.smallImg}>
                {img ? <img src={getImageUrl(img)} alt={w.Storytitle || 'Word'} /> : <div className={styles.phImg} />}
              </div>
              <div className={styles.smallBody}>
                <div className={styles.smallTitle}>{w.Storytitle || 'Word'}</div>
                <div className={styles.smallText}>{w.Storyttext || 'Description not available.'}</div>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}

function StoryAdventure({ story }: { story: ApiStory }) {
  const blocks = story.Storyadvenure?.content ?? []
  return (
    <div className={styles.story}>
      {blocks.length === 0 ? (
        <div className={styles.empty}>No story content available.</div>
      ) : (
        blocks.map((b) => (
          <div key={b._id} className={`${styles.storyBlock} glass`}>
            <div className={styles.storyImages}>
              {(b.Storyimage ?? []).slice(0, 3).map((img) => (
                <img key={img} src={getImageUrl(img)} alt="Story scene" />
              ))}
            </div>
            <div className={styles.storyText}>
              {(b.Paragraph ?? []).map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  )
}

function BrainQuest({ story }: { story: ApiStory }) {
  const qs = story.Brainquest ?? []
  return (
    <div className={styles.quiz}>
      {qs.length === 0 ? (
        <div className={styles.empty}>No brain quest content available.</div>
      ) : (
        qs.map((q) => (
          <div key={q._id || q.Question} className={`${styles.qCard} glass`}>
            <div className={styles.qTitle}>{q.Question || 'Question'}</div>
            <div className={styles.options}>
              {(q.Option ?? []).map((o) => (
                <div key={o} className={styles.option}>
                  {o}
                </div>
              ))}
            </div>
            <div className={styles.answer}>Answer: {q.Answer || '—'}</div>
          </div>
        ))
      )}
    </div>
  )
}

