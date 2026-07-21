import { Link } from 'react-router-dom'
import { FiInstagram, FiTwitch, FiSend } from 'react-icons/fi'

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
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><FiInstagram /></a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer"><FiSend /></a>
          <a href="https://www.twitch.tv" target="_blank" rel="noreferrer"><FiTwitch /></a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
