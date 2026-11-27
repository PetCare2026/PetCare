import { Link, type LinkProps } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

type CommonProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { to?: undefined };

type ButtonAsLink = CommonProps &
  Omit<LinkProps, keyof CommonProps | 'to'> & { to: LinkProps['to'] };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/** PetCare/Button: Primary, Secondary y Ghost. Con `to` se renderiza como enlace. */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', fullWidth = false, className, children, ...rest } = props;
  const classes = [
    'pc-btn',
    `pc-btn--${variant}`,
    `pc-btn--${size}`,
    fullWidth ? 'pc-btn--full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link {...(rest as Omit<LinkProps, 'className' | 'children'>)} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={classes}>
      {children}
    </button>
  );
}
