import { useEffect, useRef, useState } from 'react';
import { Arrow } from './Arrow';
import { ChevronDown } from 'lucide-react';
import { services } from '../services';
import useLogoFlip from '../hooks/useLogoFlip';
import './Navbar.css';

const links = ['Work', 'Apps', 'Stack', 'About', 'Build', 'Process', 'FAQ'];
const companyName = 'Vebgenix';

export default function Navbar({ theme, toggleTheme, onExplore, paused }) {
  const logo = useLogoFlip(paused);
  const [open, setOpen] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const servicesButton = useRef(null);
  const toggle = useRef(null);
  const close = () => {
    setOpen(false);
    setShowServices(false);
  };

  useEffect(() => {
    if (open) servicesButton.current.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open && !showServices) return;
    const firstLink = servicesButton.current;
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        if (showServices) {
          setShowServices(false);
          firstLink.focus();
        } else {
          close();
          toggle.current.focus();
        }
      } else if (open && event.key === 'Tab') {
        if (event.shiftKey && document.activeElement === firstLink) {
          event.preventDefault();
          toggle.current.focus();
        } else if (!event.shiftKey && document.activeElement === toggle.current) {
          event.preventDefault();
          firstLink.focus();
        }
      }
    };
    const outside = (event) => {
      if (!event.target.closest('.navbar')) close();
      else if (!event.target.closest('.nav-services')) setShowServices(false);
    };
    const desktop = window.matchMedia('(min-width:861px)');
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open, showServices]);

  return (
    <header
      className={'navbar' + (open ? ' is-open' : '')}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className="nav-frame">
        <a ref={logo} href="#home" className="logo" aria-label={companyName} onClick={close}>
          <img src="/logo-96.png" alt="" width="44" height="44" />
          <span className="logo-name" aria-hidden="true">
            {[...companyName].map((letter, index) => (
              <span key={index} style={{ '--letter': index }}>{letter}</span>
            ))}
          </span>
        </a>
        <nav id="site-links" aria-label="Main" className="nav-links">
          <div className="nav-services" onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setShowServices(false);
          }}>
            <button
              type="button"
              ref={servicesButton}
              aria-expanded={showServices}
              aria-controls="services-panel"
              onClick={() => setShowServices(!showServices)}
            >
              Services <ChevronDown size={16} aria-hidden="true" />
            </button>
            <div id="services-panel" hidden={!showServices} className="services-panel">
              {services.map(({ type, title, icon: Icon, summary }) => (
                <a key={type} href={'#service-' + type} onClick={(event) => {
                  onExplore(event, type);
                  close();
                }}>
                  <Icon size={21} strokeWidth={1.65} aria-hidden="true" />
                  <span>{title}<small>{summary}</small></span>
                </a>
              ))}
              <a className="nav-all-services" href="/services/" onClick={close}>
                Explore all services <Arrow />
              </a>
            </div>
          </div>
          {links.map((item) => (
            <a href={'#' + item.toLowerCase()} key={item} onClick={close}>
              {item}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="theme-switch"
            type="button"
            onClick={toggleTheme}
            aria-label="Use light theme"
            aria-pressed={theme === 'light'}
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {theme === 'dark' ? (
                <>
                  <circle cx="12" cy="12" r="4.2" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </>
              ) : (
                <path d="M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z" />
              )}
            </svg>
          </button>
          <a href="#contact" onClick={close} className="nav-cta">
            Let's talk <Arrow diagonal />
          </a>
          <button
            ref={toggle}
            type="button"
            className="hamburger"
            onClick={() => open ? close() : setOpen(true)}
            aria-controls="site-links"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
