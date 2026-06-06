import React, { useState } from 'react';
import './index.checkbox.scss';

export type CheckBoxValue = string | number;
export type CheckBoxType =
  | 'default'
  | 'primary'
  | 'success'
  | 'info'
  | 'warning'
  | 'danger';

export interface CheckBoxProps<T extends CheckBoxValue = CheckBoxValue> {
  value: T;
  label?: React.ReactNode;
  name?: string;
  type?: CheckBoxType;
  checked?: boolean;
  disabled?: boolean;
  checkGroupValue?: T[];
  indeterminate?: boolean;
  onChange?: (
    value: T,
    checked: boolean,
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
  children?: React.ReactNode;
}

export const CheckBox = <T extends CheckBoxValue = CheckBoxValue>({
  value,
  label,
  name,
  type = 'default',
  checked,
  disabled = false,
  checkGroupValue,
  indeterminate = false,
  onChange,
  children
}: CheckBoxProps<T>) => {
  const [innerChecked, setInnerChecked] = useState(checked ?? false);
  const isGroupControlled = checkGroupValue !== undefined;
  const isChecked = isGroupControlled
    ? checkGroupValue.includes(value)
    : checked ?? innerChecked;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextChecked = event.target.checked;

    if (!isGroupControlled && checked === undefined) {
      setInnerChecked(nextChecked);
    }

    onChange?.(value, nextChecked, event);
  };

  const wrapperClass = `tb-checkbox${disabled ? ' is-disabled' : ''}`;
  const inputClass = `checkbox-type_${type}${disabled ? ' is-disabled' : ''}${
    indeterminate ? ' is-indeterminate' : ''
  }`;

  return (
    <div className={wrapperClass}>
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          disabled={disabled}
          name={name}
          value={String(value)}
          className={inputClass}
          onChange={handleChange}
        />
        <span>{children ?? label ?? value}</span>
      </label>
    </div>
  );
};
