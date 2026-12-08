import { ArrowUpRight } from 'lucide-react';

export default function ActionLink({
  href,
  children,
  variant = 'light',
  className = '',
  icon: Icon = ArrowUpRight,
  ...rest
}) {
  return (
    <a href={href} className={`button button-${variant} ${className}`.trim()} {...rest}>
      <span className="button-label">{children}</span>
      <Icon className="button-icon" size={17} strokeWidth={1.7} aria-hidden="true" />
    </a>
  );
}
