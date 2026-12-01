import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from '../../hooks/RouterContext';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'on-dark';
type Size = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined };

type ButtonAsLink = ButtonBaseProps & {
  to: string;
  type?: never;
  disabled?: never;
  onClick?: (e: React.MouseEvent) => void;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClass: Record<Variant, string> = {
  primary: 'btn btn--primary',
  secondary: 'btn btn--secondary',
  ghost: 'btn btn--ghost',
  outline: 'btn btn--outline',
  'on-dark': 'btn btn--on-dark',
};

const sizeClass: Record<Size, string> = {
  sm: 'btn--sm',
  md: '',
  lg: 'btn--lg',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    icon,
    ...rest
  } = props;

  const classes = [variantClass[variant], sizeClass[size], className]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
