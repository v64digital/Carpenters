import { business } from '../../config/business';
import { footerNav, legalNav } from '../../config/navigation';
import { getPublicServices } from '../../config/services';
import { Link } from '../../hooks/RouterContext';
import { Icon, type IconName } from '../ui/Icon';

const socialIcons: { name: IconName; label: string }[] = [
  { name: 'tiktok', label: 'TikTok' },
  { name: 'facebook', label: 'Facebook' },
  { name: 'youtube', label: 'YouTube' },
  { name: 'instagram', label: 'Instagram' },
  { name: 'linkedin', label: 'LinkedIn' },
  { name: 'x', label: 'X' },
  { name: 'pinterest', label: 'Pinterest' },
  { name: 'threads', label: 'Threads' },
  { name: 'telegram', label: 'Telegram' },
  { name: 'reddit', label: 'Reddit' },
  { name: 'snapchat', label: 'Snapchat' },
];

export function SiteFooter() {
  const publicServices = getPublicServices().slice(0, 8);

  return (
    <footer className="site-footer">
      <div className="container container--wide">
        <div className="site-footer__grid">
          <div>
            <div className="site-footer__brand">
              <img className="site-brand-logo" src="/images/carpenters-logo.png" alt="" />
              {business.name}
            </div>
            <p className="site-footer__tagline">
              {business.tagline}. Careful planning, clear communication, and quality craftsmanship.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href={business.phoneHref} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon name="phone" size={16} />
                {business.phoneDisplay}
              </a>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Icon name="whatsapp" size={16} />
                Chat on WhatsApp
              </a>
            </div>
            <div className="site-footer__socials" aria-label="Social media profiles">
              {business.socialLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="site-footer__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  <Icon name={socialIcons[index].name} size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="site-footer__heading">Explore</div>
            <ul className="site-footer__list">
              {footerNav.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="site-footer__heading">Services</div>
            <ul className="site-footer__list">
              {publicServices.length === 0 ? (
                <li style={{ color: 'var(--text-muted-on-dark)' }}>Catalogue being confirmed</li>
              ) : (
                publicServices.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`}>{s.title}</Link>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div>
            <div className="site-footer__heading">Contact</div>
            <ul className="site-footer__list">
              <li>
                <a href={business.phoneHref}>Call {business.phoneDisplay}</a>
              </li>
              <li>
                <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`}>Email {business.email}</a>
              </li>
              <li>
                <Link to="/request-estimate">Request an estimate</Link>
              </li>
              {!business.address && (
                <li style={{ color: 'var(--text-muted-on-dark)', fontSize: '0.85rem' }}>
                  Address pending confirmation
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="site-footer__developer" aria-label="Website designer and developer">
          <img className="developer-logo" src={business.developer.image} alt="V64 Digital" loading="lazy" />
          <span className="footer-developer-label">Website Designed &amp; Developed By</span>
          <a className="footer-developer-name" href={business.developer.url} target="_blank" rel="noopener noreferrer">
            {business.developer.name}
          </a>
          <a className="footer-developer-domain" href={business.developer.url} target="_blank" rel="noopener noreferrer">
            {business.developer.domain}
          </a>
        </div>

        <div className="site-footer__bottom">
          <span>
            © {business.copyrightYear} {business.name}. All rights reserved.
          </span>
          <div className="site-footer__legal">
            {legalNav.map((item) => (
              <Link key={item.path} to={item.path}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
