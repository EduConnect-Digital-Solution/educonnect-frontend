import { Link } from 'react-router-dom';
import { FaFacebookF, FaXTwitter, FaLinkedinIn, FaTiktok } from 'react-icons/fa6';
import { company, legalLinks, socialLinks, schoolApp } from '@/content/marketing/site';
import whiteLogo from '@/assets/branding/educonnect-logo-white.png';

const socialLogos = { Facebook: FaFacebookF, X: FaXTwitter, LinkedIn: FaLinkedinIn, TikTok: FaTiktok };

export function Footer() {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/" aria-label="EduConnect home">
            <img src={whiteLogo} alt="EduConnect" width="330" height="137" />
          </Link>
          <p>Connecting school operations and communities — built for Nigerian schools.</p>
          <nav className="socials" aria-label="Social media">
            {socialLinks.map((link) => {
              const Logo = socialLogos[link.label];
              return <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" title={link.label} aria-label={`EduConnect on ${link.label} (opens in new tab)`}>
                <Logo size={16} aria-hidden="true" focusable="false" />
              </a>;
            })}
          </nav>
        </div>

        <nav className="footer-col" aria-label="Explore">
          <h3>Explore</h3>
          <Link to="/#features">Features</Link>
          <Link to="/#how-it-works">How it works</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/#faqs">FAQs</Link>
        </nav>

        <nav className="footer-col" aria-label="Company">
          <h3>Company</h3>
          <Link to="/contact">Contact us</Link>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={schoolApp.login}>Log in</a>
          <a href={schoolApp.register}>Get started</a>
        </nav>

        <nav className="footer-col" aria-label="Legal">
          <h3>Legal</h3>
          {legalLinks.map((link) => <Link key={link.href} to={link.href}>{link.label}</Link>)}
        </nav>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        <Link to="/#home">Back to top ↑</Link>
      </div>
    </div>
  </footer>;
}
