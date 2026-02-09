import { Link } from 'react-router-dom'
import { type ApiStory, getImageUrl, getPrimaryImage } from '../../services/scienceFictionApi'
import styles from './StoryCard.module.css'

function getStatusBadge(status?: string) {
  const s = (status ?? '').toLowerCase()
  if (s.includes('complete')) return { label: 'Completed', cls: styles.completed }
  if (s.includes('progress')) return { label: 'In Progress', cls: styles.inProgress }
  if (s.includes('publish')) return { label: 'New', cls: styles.new }
  return { label: status || 'New', cls: styles.new }
}

export default function StoryCard({ story }: { story: ApiStory }) {
  const imageName = getPrimaryImage(story)
  const title = story.Title || story.Storyadvenure?.Storytitle || 'Untitled Story'
  const short =
    story.Storyadvenure?.content?.[0]?.Paragraph?.[0] ||
    story.Wordexplore?.[0]?.Storyttext ||
    'A short description is not available for this story.'
  const badge = getStatusBadge(story.Status)

  return (
    <Link to={`/stories/${story._id}`} className={`${styles.card} glass`}>
      <div className={styles.thumb}>
        {imageName ? (
          <img src={getImageUrl(imageName)} alt={title} loading="lazy" />
        ) : (
          <div className={styles.thumbFallback} />
        )}
        <div className={`${styles.badge} ${badge.cls}`}>{badge.label}</div>
      </div>

      <div className={styles.body}>
        <div className={styles.title}>{title}</div>
        <div className={styles.desc}>{short}</div>
      </div>
    </Link>
  )
}

