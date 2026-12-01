import type { Service } from '../../config/services';
import { Link } from '../../hooks/RouterContext';
import { Icon, type IconName } from '../ui/Icon';

const validIcons = new Set<string>([
  'building', 'briefcase', 'home', 'hammer', 'cabinet', 'bath', 'frame',
  'structure', 'kitchen', 'deck', 'stairs', 'tile', 'paint', 'paint-brush',
  'wall', 'ceiling', 'door', 'window', 'carpet', 'floor', 'addition', 'siding',
]);

export function ServiceCard({ service }: { service: Service }) {
  const name: IconName = validIcons.has(service.iconKey)
    ? (service.iconKey as IconName)
    : 'hammer';

  return (
    <Link to={`/services/${service.slug}`} className="service-card">
      <div className="service-card__icon">
        <Icon name={name} size={22} />
      </div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.shortDescription}</p>
      <span className="service-card__link">
        Learn more <Icon name="arrowRight" size={16} />
      </span>
    </Link>
  );
}
