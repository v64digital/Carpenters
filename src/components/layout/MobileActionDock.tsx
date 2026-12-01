import { business } from '../../config/business';
import { Link, useRouter } from '../../hooks/RouterContext';
import { Icon } from '../ui/Icon';


export function MobileActionDock() {
  const { pathname } = useRouter();

  return (
    <nav className="mobile-dock" aria-label="Quick actions">
      <Link
        to="/request-estimate"
        className="mobile-dock__item"
        aria-current={pathname === '/request-estimate' ? 'page' : undefined}
      >
        <Icon name="quote" size={20} className="dock-svg dock-svg--quote" />
        Quote
      </Link>

      <a href={business.phoneHref} className="mobile-dock__item">
        <Icon name="phone" size={20} className="dock-svg dock-svg--phone" />
        Call
      </a>

      <Link
        to="/"
        className="mobile-dock__item mobile-dock__item--center"
        aria-current={pathname === '/' ? 'page' : undefined}
      >
        <span className="mobile-dock__icon-wrap">
          <Icon name="home" size={20} className="dock-svg dock-svg--home" />
        </span>
        Home
      </Link>

      <Link
        to="/services"
        className="mobile-dock__item"
        aria-current={pathname === '/services' || pathname.startsWith('/services/') ? 'page' : undefined}
      >
        <Icon name="services" size={20} className="dock-svg dock-svg--services" />
        Services
      </Link>

      <a
        href={business.whatsappHref}
        className="mobile-dock__item"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name="whatsapp" size={20} className="dock-svg dock-svg--whatsapp" />
        WhatsApp
      </a>
    </nav>
  );
}
