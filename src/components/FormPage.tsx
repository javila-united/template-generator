import React, { useCallback, useState } from 'react';
import type { Template, TemplateValues, FormErrors } from '../types/templates';
import { FormSection } from './FormSection';
import { StatusDisplay } from './StatusDisplay';
import { InvestorSelector } from './InvestorSelector';
import { generateDocx, buildFilename } from '../utils/docx';
import { isFieldRequired, isFieldVisible } from '../utils/validation';

interface FormPageProps {
  template: Template;
  onBack: () => void;
}

type StatusType = '' | 'loading' | 'success' | 'error';

export const FormPage: React.FC<FormPageProps> = ({ template, onBack }) => {
  const [values, setValues] = useState<TemplateValues>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ type: StatusType; message: string }>({ type: '', message: '' });

  const handleFieldChange = useCallback((key: string, value: any) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleClearError = useCallback((key: string) => {
    setErrors((prev) => ({ ...prev, [key]: false }));
  }, []);

  const clearStatus = useCallback(() => {
    setStatus({ type: '', message: '' });
  }, []);

  const handleClearForm = useCallback(() => {
    setValues({});
    setErrors({});
    clearStatus();
  }, [clearStatus]);

  const handleValidateAndSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: FormErrors = {};
    let isValid = true;

    template.sections.forEach((section) => {
      section.fields.forEach((field) => {
        if (!isFieldVisible(field, values)) {
          return;
        }

        const fieldValue = values[field.key];
        if (isFieldRequired(field, values) && !fieldValue) {
          newErrors[field.key] = true;
          isValid = false;
        }
      });
    });

    if (!isValid) {
      setErrors(newErrors);
      setStatus({
        type: 'error',
        message: 'Please fill in all required fields.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Generating your document…' });

    try {
      const docxBlob = await generateDocx(template, values);
      const filename = buildFilename(template, values);

      const url = URL.createObjectURL(docxBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setStatus({
        type: 'success',
        message: `✓ <strong>${filename}</strong> downloaded successfully.`,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setStatus({
        type: 'error',
        message: `Error: ${errorMessage}`,
      });
    }
  }, [template, values]);

  return (
    <div className="form-page">
      <div className="form-header">
        <h2>{template.title}</h2>
        <p>{template.subtitle}</p>
      </div>

      <div className="form-layout">
        <aside className="form-sidebar">
          <InvestorSelector />
        </aside>

        <main className="form-main">
          <form id="docForm" onSubmit={handleValidateAndSubmit} noValidate>
            <div id="form-fields-container">
              {template.sections.map((section) => (
                <FormSection
                  key={section.label}
                  section={section}
                  values={values}
                  errors={errors}
                  onChange={handleFieldChange}
                  onClearError={handleClearError}
                />
              ))}
            </div>

            <hr className="divider" />

            <div className="actions">
              <button type="submit" className="btn btn-primary">
                &#8595; Generate Document
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleClearForm}>
                Clear
              </button>
            </div>

            <StatusDisplay type={status.type} message={status.message} />
          </form>
        </main>
      </div>

      <button className="back-btn" id="backBtn" onClick={onBack}>
        &#8592; Back to Templates
      </button>
    </div>
  );
};
