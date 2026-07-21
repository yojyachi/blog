import { Link, useParams } from 'react-router-dom'
import { posts } from '../data/posts'

function SinglePost() {
  const { id } = useParams()
  const post = posts.find((entry) => entry.id === Number(id))

  if (!post) {
    return (
      <main className="page-shell not-found">
        <h1>Article not found.</h1>
        <p>The story you are looking for is no longer in the archive.</p>
        <Link to="/blog" className="primary-btn">Return to journal</Link>
      </main>
    )
  }

  const relatedPosts = posts.filter((entry) => entry.id !== post.id).slice(0, 3)

  return (
    <main className="page-shell article-page">
      <img className="article-image" src={post.image} alt={post.title} />
      <div className="article-meta">
        <p className="eyebrow">{post.category}</p>
        <h1>{post.title}</h1>
        <p>{post.author} • {post.date} • {post.readTime}</p>
      </div>
      <article className="article-content">
        <p>{post.content}</p>
      </article>
      <section className="section-block">
        <div className="section-heading">
          <h2>Related stories</h2>
        </div>
        <div className="card-grid">
          {relatedPosts.map((entry) => (
            <article key={entry.id} className="card">
              <img src={entry.image} alt={entry.title} />
              <div className="card-body">
                <h3>{entry.title}</h3>
                <Link to={`/blog/${entry.id}`} className="text-link">Read more</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default SinglePost
