import React, { useState, useCallback } from 'react';
import type { Template } from '../types/templates';
import { TEMPLATES } from '../data/templates';
import { TemplateGallery } from './TemplateGallery';
import { FormPage } from './FormPage';

export const DocGenerator: React.FC = () => {
  const [currentTemplate, setCurrentTemplate] = useState<Template | null>(null);

  const handleSelectTemplate = useCallback((templateKey: string) => {
    const template = TEMPLATES[templateKey as keyof typeof TEMPLATES];
    setCurrentTemplate(template);
    window.scrollTo(0, 0);
  }, []);

  const handleBack = useCallback(() => {
    setCurrentTemplate(null);
  }, []);

  return (
    <div>
      <header>
        <div className="logo">Rockwell Goldmann Properties <span>Document Generator</span></div>
      </header>

      {!currentTemplate ? (
        <TemplateGallery onSelectTemplate={handleSelectTemplate} />
      ) : (
        <FormPage template={currentTemplate} onBack={handleBack} />
      )}
    </div>
  );
};
