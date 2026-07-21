import { useState } from 'react'
import { Link } from 'react-router-dom'
import { featuredPost, latestPosts, trendingPosts } from '../data/posts'
import BlogCard from '../components/BlogCard'
import Button from '../components/Button'
import Section from '../components/Section'

function Home() {
  const [status, setStatus] = useState('')
  const [email, setEmail] = useState('')

  const handleSubscribe = (event) => {
    event.preventDefault()
    if (!email.trim()) {
      setStatus('Please enter an email address.')
      return
    }

    setStatus(`Thanks for subscribing, ${email}!`)
    setEmail('')
  }

  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">AURA / Editorial Streetwear</p>
          <h1>Quiet luxury, city rhythm, and the future of street style.</h1>
          <p className="hero-text">
            A fictional underground label shaping culture through sharp silhouettes, intimate stories, and modern editorial voice.
          </p>
          <Link className="primary-btn" to="/blog">
            Explore the journal
          </Link>
        </div>
        <div className="hero-panel">
          <img src={featuredPost.image} alt={featuredPost.title} />
          <div className="hero-panel-content">
            <p className="category-pill">Featured story</p>
            <h2>{featuredPost.title}</h2>
            <p>{featuredPost.excerpt}</p>
          </div>
        </div>
      </section>

      <Section eyebrow="Latest reads" title="Latest posts" description="Fresh stories from the editorial archive.">
        <div className="section-heading">
          <div />
          <Link to="/blog" className="text-link">View all</Link>
        </div>
        <div className="card-grid">
          {latestPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </Section>

      <Section eyebrow="Momentum" title="Trending now" description="The pieces shaping the conversation right now.">
        <div className="trending-list">
          {trendingPosts.map((post) => (
            <div key={post.id} className="trending-item">
              <p className="category-pill">{post.category}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link to={`/blog/${post.id}`} className="text-link">
                Continue reading
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="newsletter">
        <h2>Join the AURA list.</h2>
        <p>Receive the next editorial drop, event invite, and capsule release notes.</p>
        <form className="newsletter-form" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Button type="submit">Subscribe</Button>
        </form>
        {status ? <p className="form-status">{status}</p> : null}
      </section>
    </main>
  )
}

export default Home
