import type React from 'react';
import './index.link.scss';

export type LinkType = 'primary' | 'success' | 'info' | 'warning' | 'danger';

export interface LinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  type?: LinkType;
  disabled?: boolean;
  underline?: boolean;
  icon?: string;
  children?: React.ReactNode;
}

const Link: React.FC<LinkProps> = ({
  type,
  href,
  target = '_blank',
  disabled = false,
  underline = false,
  icon,
  className,
  children,
  ...rest
}) => {
  const classNames = [
    'tb-link',
    type ? `a_${type}` : '',
    disabled ? 'is_disabled' : '',
    underline ? '' : 'is_underline',
    icon ? `iconfont ${icon}` : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  if (!href || disabled) {
    return (
      <span className={classNames} aria-disabled={disabled}>
        {children}
      </span>
    );
  }

  return (
    <a {...rest} href={href} target={target} className={classNames}>
      {children}
    </a>
  );
};

export default Link;
