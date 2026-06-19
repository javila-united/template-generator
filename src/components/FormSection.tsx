import React, { useMemo } from 'react';
import type { Section, TemplateValues } from '../types/templates';
import { FormField } from './FormField';
import { isFieldVisible } from '../utils/validation';

interface FormSectionProps {
  section: Section;
  values: TemplateValues;
  errors: Record<string, boolean>;
  onChange: (key: string, value: any) => void;
  onClearError: (key: string) => void;
}

export const FormSection: React.FC<FormSectionProps> = ({
  section,
  values,
  errors,
  onChange,
  onClearError,
}) => {
  const visibleFields = useMemo(
    () => section.fields.filter(field => isFieldVisible(field, values)),
    [section.fields, values]
  );

  if (visibleFields.length === 0) return null;

  return (
    <>
      <p className="section-label">{section.label}</p>
      {visibleFields.map((field) => (
        <FormField
          key={field.key}
          field={field}
          value={values[field.key] ?? ''}
          error={errors[field.key] || false}
          onChange={onChange}
          onClearError={onClearError}
        />
      ))}
      <hr className="divider" />
    </>
  );
};
