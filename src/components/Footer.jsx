import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div>
        <p className="brand footer-brand">AURA.<span>MAGAZINE</span></p>
        <p>Editorial streetwear stories for the modern city.</p>
      </div>
      <div>
        <h3>Navigate</h3>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <div>
        <h3>Follow</h3>
        <div className="social-links">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
          <a href="https://www.twitch.tv" target="_blank" rel="noreferrer">Twitch</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
