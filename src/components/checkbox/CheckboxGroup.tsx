import React from 'react';
import {
  CheckBox,
  type CheckBoxProps,
  type CheckBoxValue
} from './Checkbox';

export interface CheckBoxOption<T extends CheckBoxValue = CheckBoxValue> {
  value: T;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface CheckBoxGroupProps<T extends CheckBoxValue = CheckBoxValue> {
  name?: string;
  value?: T[];
  disabled?: boolean;
  options?: CheckBoxOption<T>[];
  onChange?: (
    value: T[],
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
  children?: React.ReactNode;
}

export const CheckBoxGroup = <T extends CheckBoxValue = CheckBoxValue>({
  name,
  value = [],
  disabled = false,
  options = [],
  onChange,
  children
}: CheckBoxGroupProps<T>) => {
  const handleChange = (
    optionValue: T,
    checked: boolean,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const nextValue = checked
      ? [...value, optionValue]
      : value.filter((item) => item !== optionValue);

    onChange?.(nextValue, event);
  };

  if (React.Children.count(children) > 0) {
    return (
      <div className="tb-checkbox-group">
        {React.Children.map(children, (child) => {
          if (!React.isValidElement<Partial<CheckBoxProps<T>>>(child)) {
            return child;
          }

          return React.cloneElement(child, {
            checkGroupValue: value,
            name,
            disabled: disabled || child.props.disabled,
            onChange: handleChange
          });
        })}
      </div>
    );
  }

  return (
    <div className="tb-checkbox-group">
      {options.map((option) => (
        <CheckBox
          key={String(option.value)}
          value={option.value}
          label={option.label}
          name={name}
          checkGroupValue={value}
          disabled={disabled || option.disabled}
          onChange={handleChange}
        />
      ))}
    </div>
  );
};
