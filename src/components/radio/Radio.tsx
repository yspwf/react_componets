import React from 'react';
import './index.radio.scss';

export type RadioValue = string | number;
export type RadioType =
  | 'default'
  | 'primary'
  | 'success'
  | 'info'
  | 'warning'
  | 'danger';

export interface RadioProps<T extends RadioValue = RadioValue> {
  value: T;
  label?: React.ReactNode;
  name?: string;
  type?: RadioType;
  checked?: boolean;
  disabled?: boolean;
  groupValue?: T;
  onChange?: (value: T, event: React.ChangeEvent<HTMLInputElement>) => void;
  children?: React.ReactNode;
}

export const Radio = <T extends RadioValue = RadioValue>({
  value,
  label,
  name,
  type = 'default',
  checked = false,
  disabled = false,
  groupValue,
  onChange,
  children
}: RadioProps<T>) => {
  const isChecked = groupValue !== undefined ? groupValue === value : checked;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(value, event);
  };

  const wrapperClass = `tb-radio${disabled ? ' is-disabled' : ''}`;
  const inputClass = `radio-type_${type}${disabled ? ' is-disabled' : ''}`;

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
        <span>{children ?? label ?? value}</span>
      </label>
    </div>
  );
};
