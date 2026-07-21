import { Link } from 'react-router-dom'

function BlogCard({ post }) {
  return (
    <article className="card">
      <img src={post.image} alt={post.title} />
      <div className="card-body">
        <p className="category-pill">{post.category}</p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <Link to={`/blog/${post.id}`} className="text-link">
          Read article →
        </Link>
      </div>
    </article>
  )
}

export default BlogCard
