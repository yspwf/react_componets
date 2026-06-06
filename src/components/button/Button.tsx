import React, { memo } from 'react';
import './index.button.scss';

export type ButtonType =
  | 'primary'
  | 'success'
  | 'info'
  | 'warning'
  | 'danger'
  | 'text';

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  type?: ButtonType;
  htmlType?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  width?: number;
  height?: number;
  circle?: boolean;
  dashed?: boolean;
  loading?: boolean;
}

const Button = memo(function Button({
  type = 'primary',
  htmlType = 'button',
  width,
  height,
  disabled = false,
  circle = false,
  dashed = false,
  loading = false,
  className,
  children,
  style,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const buttonStyle: React.CSSProperties = {
    ...style,
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
    ...(circle ? { borderRadius: '50%' } : {})
  };

  const classNames = [
    'tb-button',
    `tb-button--${type}`,
    isDisabled ? 'is-disabled' : '',
    loading ? 'is-loading' : '',
    dashed ? 'is-dashed' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="button">
      <button
        {...rest}
        type={htmlType}
        className={classNames}
        style={buttonStyle}
        disabled={isDisabled}
      >
        {loading && (
          <span className="btn-icon-loading" aria-hidden="true">
            ○
          </span>
        )}
        {children}
      </button>
    </div>
  );
});

export default Button;
