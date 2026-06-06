import React from 'react';
import type { RadioProps, RadioValue } from './Radio';
import './index.radiobutton.scss';

export type RadioButtonSize = 'mini' | 'small' | 'default' | 'large';
export type RadioButtonStyle = 'outline' | 'solid';

export interface RadioButtonProps<T extends RadioValue = RadioValue>
  extends RadioProps<T> {
  size?: RadioButtonSize;
  buttonStyle?: RadioButtonStyle;
}

export const RadioButton = <T extends RadioValue = RadioValue>({
  value,
  label,
  name,
  type = 'default',
  checked = false,
  disabled = false,
  groupValue,
  onChange,
  children,
  size = 'default',
  buttonStyle = 'outline'
}: RadioButtonProps<T>) => {
  const isChecked = groupValue !== undefined ? groupValue === value : checked;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(value, event);
  };

  const wrapperClass = `tb-radio-button${disabled ? ' is-disabled' : ''}`;
  const inputClass = `radio-button-type_${type}${
    disabled ? ' is-disabled' : ''
  }`;
  const spanClass = `tb-radio-button--${size} tb-radio-button--${type}_${buttonStyle}`;

  return (
    <div className={wrapperClass}>
      <label>
        <input
          type="radio"
          checked={isChecked}
          name={name}
          disabled={disabled}
          value={String(value)}
          className={inputClass}
          onChange={handleChange}
        />
        <span className={spanClass}>{children ?? label ?? value}</span>
      </label>
    </div>
  );
};
