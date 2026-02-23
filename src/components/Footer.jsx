import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-content container">
        <div className="footer-main">
          <button className="footer-logo" onClick={scrollToTop}>
            <span className="logo-text">RN</span>
          </button>

          <p className="footer-tagline">
            Crafting elegant solutions with clean code
          </p>

          <div className="footer-social">
            <a
              href="https://github.com/raghavendra-n"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/raghavendra-n"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:raghavendra.n@example.com"
              className="footer-social-link"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Raghavendra N. All rights reserved.
          </p>
          <p className="footer-made-with">
            Made with <FaHeart className="heart-icon" /> and lots of coffee
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
