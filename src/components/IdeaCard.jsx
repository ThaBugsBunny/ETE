import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

export default function IdeaCard({ idea, onVote, onBookmark, canManage, onDelete }) {
  return (
    <article className="idea-card">
      <div className="card-topline"><span className="eyebrow">{idea.domain}</span><StatusBadge status={idea.status} /></div>
      <Link to={`/ideas/${idea._id}`} className="card-title">{idea.title}</Link>
      <p className="card-problem">{idea.problemStatement}</p>
      <div className="tag-row">{idea.technologies?.map((technology) => <span key={technology} className="tech-tag">{technology}</span>)}</div>
      <div className="card-impact"><strong>Expected impact</strong><span>{idea.expectedImpact}</span></div>
      <div className="card-footer">
        <button className="vote-button" onClick={() => onVote(idea._id)}><span>^</span> {idea.votes?.length || idea.voteCount || 0} votes</button>
        <button className={`bookmark-button ${idea.isBookmarked ? 'active' : ''}`} onClick={() => onBookmark(idea._id)} aria-label="Bookmark idea">{idea.isBookmarked ? 'Saved' : 'Save'}</button>
        {canManage && <><Link className="text-action" to={`/ideas/${idea._id}/edit`}>Edit</Link><button className="text-action danger" onClick={() => onDelete(idea._id)}>Delete</button></>}
      </div>
    </article>
  )
}
