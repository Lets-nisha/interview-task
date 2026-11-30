
const Footer = () => {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__inner">
        
        <div className="site-footer__banner">
          <div className="site-footer__banner-text">
            <span className="site-footer__eyebrow">• STAY IN ORBIT</span>
            <h2 className="site-footer__banner-title">
              Get our stories first on Google
            </h2>
            <p className="site-footer__banner-desc">
              Add our publication as a preferred source to see our latest stories in Google Top Stories.
            </p>
          </div>

          <a
            href="#google-source"
            className="site-footer__google-btn"
            aria-label="Add as a preferred source on Google"
          >
            <span className="site-footer__google-g">G</span>
            <span>Add as a preferred source on Google</span>
          </a>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <div className="site-footer__logo-mark" aria-hidden="true">
              ∞
            </div>
            <p className="site-footer__tagline">
              Human stories.
              <br />
              Uncharted possibilities.
            </p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__col-heading">EXPLORE</h3>
            <ul className="site-footer__links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#portfolio">Portfolio</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#blog">Blog</a>
              </li>
              <li>
                <a href="#career">Career</a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__col-heading">REACH</h3>
            <div className="site-footer__reach-group">
              <span className="site-footer__reach-label">EMAIL</span>
              <a
                href="mailto:hello@example.com"
                className="site-footer__reach-value"
              >
                hello@example.com
              </a>
            </div>
            <div className="site-footer__reach-group">
              <span className="site-footer__reach-label">PHONE</span>
              <a href="tel:+910000000000" className="site-footer__reach-value">
                +91-XXXXXXXXXX
              </a>
            </div>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__col-heading">FOLLOW US</h3>
            <div className="site-footer__socials">
              <a href="#facebook" aria-label="Facebook" className="site-footer__social-btn">
                f
              </a>
              <a href="#instagram" aria-label="Instagram" className="site-footer__social-btn">
                ◎
              </a>
              <a href="#linkedin" aria-label="LinkedIn" className="site-footer__social-btn">
                in
              </a>
              <a href="#x" aria-label="X" className="site-footer__social-btn">
                𝕏
              </a>
              <a href="#youtube" aria-label="YouTube" className="site-footer__social-btn">
                ▶
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © 2026 BRAND NAME. ALL RIGHTS RESERVED.
          </p>

          <div className="site-footer__legal">
            <a href="#privacy-policy">Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href="#cookies-policy">Cookies Policy</a>
          </div>

          <a
            href="#top"
            onClick={scrollToTop}
            className="site-footer__top-btn"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;