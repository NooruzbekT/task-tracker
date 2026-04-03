import { useState, useCallback } from 'react';

export function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  const handleChange = useCallback((field) => (e) => {
    const { value, type, checked } = e.target;
    setValues(prev => ({
      ...prev,
      [field]: type === 'checkbox' ? checked : value,
    }));
  }, []);

  const setValue = useCallback((field, value) => {
    setValues(prev => ({ ...prev, [field]: value }));
  }, []);

  const reset = useCallback(() => {
    setValues(initialValues);
  }, [initialValues]);

  return { values, handleChange, setValue, setValues, reset };
}
