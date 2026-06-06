import React, { memo } from 'react';
import './Button.module.scss';

export interface ButtonProps {
  type?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'default' | 'large';
  loading?: boolean;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = memo(
  ({ type = 'primary', size = 'default', loading, disabled, onClick, children }) => {
    const className = `btn btn-${type} btn-${size} ${disabled ? 'disabled' : ''} ${loading ? 'loading' : ''}`;
    return (
      <button className={className} disabled={disabled || loading} onClick={onClick}>
        {loading && <span className="spinner" />}
        {children}
      </button>
    );
  }
);

export default Button;