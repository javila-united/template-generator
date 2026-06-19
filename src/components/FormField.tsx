import React, { useCallback, useMemo } from 'react';
import type { Field } from '../types/templates';
import { getFieldId, getFieldGroupId } from '../utils/validation';

interface FormFieldProps {
  field: Field;
  value: any;
  error: boolean;
  onChange: (key: string, value: any) => void;
  onClearError: (key: string) => void;
}

export const FormField: React.FC<FormFieldProps> = ({
  field,
  value,
  error,
  onChange,
  onClearError,
}) => {
  const fieldId = useMemo(() => getFieldId(field), [field]);
  const groupId = useMemo(() => getFieldGroupId(field), [field]);

  const handleChange = useCallback(
    (newValue: any) => {
      onChange(field.key, newValue);
      onClearError(field.key);
    },
    [field.key, onChange, onClearError]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    handleChange(e.target.value);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(e.target.checked ? 'yes' : 'no');
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(e.target.value);
  };

  const renderLabel = () => (
    <>
      {field.label}
      {field.hint && <span className="hint">{field.hint}</span>}
    </>
  );

  if (field.type === 'radio') {
    return (
      <div className="field-group" data-field-key={field.key}>
        <label>{renderLabel()}</label>
        <div className={`radio-group ${error ? 'error' : ''}`} id={groupId}>
          {field.options?.map((option, index) => (
            <label key={option.value} className="radio-option">
              <input
                type="radio"
                name={field.key}
                value={option.value}
                id={`${fieldId}_${index}`}
                checked={value === option.value}
                onChange={handleRadioChange}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (field.type === 'checkbox') {
    return (
      <div className="field-group" data-field-key={field.key}>
        <label className={`checkbox-option ${error ? 'error' : ''}`} htmlFor={fieldId}>
          <input
            type="checkbox"
            id={fieldId}
            name={field.key}
            checked={value === 'yes'}
            onChange={handleCheckboxChange}
          />
          <span>{field.checkboxLabel || field.label}</span>
        </label>
      </div>
    );
  }

  if (field.type === 'select') {
    return (
      <div className="field-group" data-field-key={field.key}>
        <label htmlFor={fieldId}>{renderLabel()}</label>
        <select
          id={fieldId}
          name={field.key}
          value={value || ''}
          onChange={handleInputChange}
          className={error ? 'error' : ''}
        >
          <option value="">{field.placeholder || 'Select an option'}</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (field.textarea) {
    return (
      <div className="field-group" data-field-key={field.key}>
        <label htmlFor={fieldId}>{renderLabel()}</label>
        <textarea
          id={fieldId}
          name={field.key}
          placeholder={field.placeholder || ''}
          value={value || ''}
          onChange={handleInputChange}
          className={error ? 'error' : ''}
        />
      </div>
    );
  }

  return (
    <div className="field-group" data-field-key={field.key}>
      <label htmlFor={fieldId}>{renderLabel()}</label>
      <input
        type="text"
        id={fieldId}
        name={field.key}
        placeholder={field.placeholder || ''}
        value={value || ''}
        onChange={handleInputChange}
        className={error ? 'error' : ''}
      />
    </div>
  );
};
