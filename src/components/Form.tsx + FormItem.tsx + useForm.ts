import React, { createContext, useContext, useState } from 'react';

interface FormContextProps {
  values: Record<string, any>;
  setFieldValue: (name: string, value: any) => void;
}

const FormContext = createContext<FormContextProps>({ values: {}, setFieldValue: () => {} });

export const useForm = () => useContext(FormContext);

export const Form: React.FC<{ onFinish?: (values: any) => void; children?: React.ReactNode; }> = ({ onFinish, children }) => {
  const [values, setValues] = useState<Record<string, any>>({});
  const setFieldValue = (name: string, value: any) => setValues({ ...values, [name]: value });

  const submit = () => onFinish?.(values);

  return <FormContext.Provider value={{ values, setFieldValue }}>
    <form onSubmit={e => { e.preventDefault(); submit(); }}>{children}</form>
  </FormContext.Provider>;
};

export const FormItem: React.FC<{ name: string; label?: string; children?: React.ReactNode }> = ({ name, label, children }) => {
  const { values, setFieldValue } = useForm();
  return (
    <div className="form-item">
      {label && <label>{label}</label>}
      {React.cloneElement(children as any, { value: values[name], onChange: (e: any) => setFieldValue(name, e.target.value) })}
    </div>
  );
};