import React from 'react';
import { Radio, type RadioProps, type RadioValue } from './Radio';
import {
  RadioButton,
  type RadioButtonProps,
  type RadioButtonSize,
  type RadioButtonStyle
} from './RadioButton';

export interface RadioOption<T extends RadioValue = RadioValue> {
  label: React.ReactNode;
  value: T;
  disabled?: boolean;
}

export interface RadioGroupProps<T extends RadioValue = RadioValue> {
  name?: string;
  value?: T;
  disabled?: boolean;
  optionType?: 'default' | 'button';
  size?: RadioButtonSize;
  buttonStyle?: RadioButtonStyle;
  options?: RadioOption<T>[];
  onChange?: (value: T) => void;
  children?: React.ReactNode;
}

type RadioChildProps<T extends RadioValue> = Partial<
  RadioProps<T> & RadioButtonProps<T>
>;

export const RadioGroup = <T extends RadioValue = RadioValue>({
  name,
  value,
  disabled = false,
  optionType = 'default',
  size = 'default',
  buttonStyle = 'outline',
  options = [],
  onChange,
  children
}: RadioGroupProps<T>) => {
  const handleChange = (nextValue: T) => {
    onChange?.(nextValue);
  };

  if (React.Children.count(children) > 0) {
    return (
      <div className="tb-radio-group">
        {React.Children.map(children, (child) => {
          if (!React.isValidElement<RadioChildProps<T>>(child)) {
            return child;
          }

          return React.cloneElement(child, {
            groupValue: value,
            name,
            disabled: disabled || child.props.disabled,
            onChange: handleChange,
            size,
            buttonStyle
          });
        })}
      </div>
    );
  }

  return (
    <div className="tb-radio-group">
      {options.map((option) => {
        const commonProps = {
          key: String(option.value),
          value: option.value,
          groupValue: value,
          name,
          disabled: disabled || option.disabled,
          onChange: handleChange
        };

        if (optionType === 'button') {
          return (
            <RadioButton
              {...commonProps}
              size={size}
              buttonStyle={buttonStyle}
            >
              {option.label}
            </RadioButton>
          );
        }

        return <Radio {...commonProps}>{option.label}</Radio>;
      })}
    </div>
  );
};
