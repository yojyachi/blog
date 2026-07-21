import { useMemo, useState } from 'react'
import { posts } from '../data/posts'
import BlogCard from '../components/BlogCard'
import PageShell from '../components/PageShell'

const categories = ['All', ...new Set(posts.map((post) => post.category))]

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const categoryMatch = selectedCategory === 'All' || post.category === selectedCategory
      const searchMatch = `${post.title} ${post.excerpt}`.toLowerCase().includes(search.toLowerCase())
      return categoryMatch && searchMatch
    })
  }, [search, selectedCategory])

  return (
    <PageShell eyebrow="Journal" title="Stories, drops, and city notes." description="Browse the archive of editorials, styling notes, and brand dispatches.">
      <section className="toolbar">
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search articles"
        />
        <div className="chip-row">
          {categories.map((category) => (
            <button
              key={category}
              className={`chip ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="card-grid">
        {filteredPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </section>
    </PageShell>
  )
}

export default Blog
