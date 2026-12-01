import { useEffect, useId, useRef, useState } from 'react';
import { business } from '../../config/business';
import { mainNav, getServiceNavGroups } from '../../config/navigation';
import { Link, useRouter } from '../../hooks/RouterContext';
import { Icon } from '../ui/Icon';
import { Button } from '../ui/Button';

export function SiteHeader() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const megaBtnId = useId();
  const megaPanelId = useId();
  const serviceGroups = getServiceNavGroups();

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [megaOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand">
            <img className="site-brand-logo" src="/images/carpenters-logo.png" alt="" />
            {business.name}
          </Link>

          <nav className="site-header__nav" aria-label="Main">
            {mainNav.map((item) => {
              if (item.path === '/services') {
                return (
                  <div className="mega-wrap" key={item.path} ref={megaRef}>
                    <button
                      type="button"
                      id={megaBtnId}
                      className="site-header__link"
                      aria-expanded={megaOpen}
                      aria-controls={megaPanelId}
                      onClick={() => setMegaOpen((v) => !v)}
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                    >
                      Services
                      <Icon name="chevronDown" size={16} style={{ marginLeft: 4, verticalAlign: 'middle' }} />
                    </button>
                    <div
                      id={megaPanelId}
                      role="region"
                      aria-labelledby={megaBtnId}
                      className="mega-panel"
                      data-open={megaOpen}
                      hidden={!megaOpen}
                    >
                      {serviceGroups.length === 0 ? (
                        <p style={{ color: 'rgba(248,251,255,0.7)', margin: 0, fontSize: '0.9rem' }}>
                          Service catalogue is being confirmed. Contact us for current offerings.
                        </p>
                      ) : (
                        <>
                          <div className="mega-panel__grid">
                            {serviceGroups.map((group) => (
                              <div key={group.category}>
                                <div className="mega-panel__group-title">{group.label}</div>
                                <ul className="mega-panel__list">
                                  {group.items.map((s) => (
                                    <li key={s.path}>
                                      <Link to={s.path}>{s.title}</Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                          <div className="mega-panel__footer">
                            <Link to="/services" style={{ color: 'var(--color-sky)', fontWeight: 600 }}>
                              View all services →
                            </Link>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="site-header__link"
                  aria-current={pathname === item.path ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <a href={business.phoneHref} className="site-header__phone">
              <Icon name="phone" size={16} />
              {business.phoneDisplay}
            </a>
            <Button to="/request-estimate" variant="primary" size="sm">
              Request Estimate
            </Button>
          </div>

          <button
            type="button"
            className="site-header__menu-btn"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </header>

      
      <div
        className="mobile-drawer-backdrop"
        data-open={mobileOpen}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      />
      <div
        className="mobile-drawer"
        data-open={mobileOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        hidden={!mobileOpen}
      >
        <div className="mobile-drawer__header">
          <Link to="/" className="mobile-drawer__brand" onClick={() => setMobileOpen(false)}>
            <img className="site-brand-logo" src="/images/carpenters-logo.png" alt="" />
            {business.name}
          </Link>
          <button
            type="button"
            className="mobile-drawer__close"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav className="mobile-drawer__nav" aria-label="Mobile">
          {mainNav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              aria-current={pathname === item.path ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          {serviceGroups.length > 0 && (
            <div className="mobile-drawer__services">
              {serviceGroups.flatMap((g) =>
                g.items.slice(0, 4).map((s) => (
                  <Link key={s.path} to={s.path} onClick={() => setMobileOpen(false)}>
                    {s.title}
                  </Link>
                ))
              )}
            </div>
          )}
          <Link to="/faqs" onClick={() => setMobileOpen(false)}>
            FAQs
          </Link>
        </nav>

        <div className="mobile-drawer__cta">
          <Button to="/request-estimate" variant="primary">
            Request an Estimate
          </Button>
          <a href={business.phoneHref} className="btn btn--on-dark">
            <Icon name="phone" size={18} />
            Call {business.phoneDisplay}
          </a>
          <a
            href={business.whatsappHref}
            className="btn btn--on-dark"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
