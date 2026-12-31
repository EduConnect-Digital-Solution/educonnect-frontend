import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { navigation, schoolApp } from '@/content/marketing/site';
import whiteLogo from '@/assets/branding/educonnect-logo-white.png';

const sectionIds = ['home', 'features', 'how-it-works', 'faqs'];

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const toggle = useRef(null);
  const panel = useRef(null);
  const header = useRef(null);
  const solid = !isHome || pastHero;

  // Homepage: floating glass capsule over the hero, solid once the hero scrolls away.
  // Every other public page has no dark hero, so the capsule is always solid.
  useEffect(() => {
    if (!isHome) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = document.getElementById('home');
      const threshold = hero ? hero.offsetTop + hero.offsetHeight - 110 : 0;
      setPastHero(window.scrollY > threshold);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const initial = requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(initial);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome]);

  // On the homepage, track which section is being viewed for the gold active underline.
  useEffect(() => {
    if (!isHome || !('IntersectionObserver' in window)) return undefined;
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  // Mobile navigation: focus, Escape, outside click and resize handling.
  useEffect(() => {
    if (!open) return undefined;
    panel.current?.querySelector('a')?.focus();
    function onKeydown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function onOutside(event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKeydown);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  function isActive(href) {
    if (isHome) {
      if (href === '/pricing' || href === '/contact') return false;
      const id = href.split('#')[1];
      return id === activeSection;
    }
    return pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
  }

  const closeMenu = () => setOpen(false);

  return (
    <header ref={header} className={`site-header${solid ? ' is-solid' : ''}`} id="siteHeader">
      <div className="header-bar">
        <Link to="/" className="brand" aria-label="EduConnect home" onClick={closeMenu}>
          <img className="logo-white" src={whiteLogo} alt="EduConnect" width="330" height="137" />
          <img className="logo-blue" src="/brand/educonnect-logo.png" alt="EduConnect" width="330" height="137" />
        </Link>

        <nav className="nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link key={item.href} to={item.href} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <a className="login-link" href={schoolApp.login}>Log in</a>
          <Link className="btn-pill" to="/contact" onClick={closeMenu}>
            <span className="cta-long">Book a walkthrough</span><span className="cta-short">Book a demo</span>
            <ArrowRight className="icon" aria-hidden="true" />
          </Link>
          <button
            ref={toggle}
            className="menu-toggle"
            type="button"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="icon icon-close" aria-hidden="true" /> : <Menu className="icon icon-menu" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav ref={panel} id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        <div className="mobile-nav-inner">
          {navigation.map((item) => (
            <Link key={item.href} to={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <div className="mobile-nav-actions">
            <a className="btn btn-secondary" href={schoolApp.login}>Log in</a>
            <Link className="btn btn-primary" to="/contact" onClick={closeMenu}>Book a walkthrough</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
