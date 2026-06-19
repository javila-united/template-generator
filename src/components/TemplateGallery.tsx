import React from 'react';
import { TEMPLATES } from '../data/templates';

interface TemplateGalleryProps {
  onSelectTemplate: (templateKey: string) => void;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ onSelectTemplate }) => {
  const lendingTemplates = ['rare', 'protected', 'protectedSecond', 'loan', 'loanAgreement', 'payoff1', 'payoff2'];
  const transactionTemplates = ['warrantyDeed', 'warrantyDeedVendorsLien', 'specialWarrantyDeed'];
  const acquisitionTemplates = ['purchaseAgreement', 'loanAuthorization'];

  const icons: Record<string, string> = {
    rare: '📄',
    protected: '🔐',
    protectedSecond: '📋',
    loan: '💰',
    loanAgreement: '📝',
    payoff1: '📈',
    payoff2: '📊',
    warrantyDeed: '🔑',
    warrantyDeedVendorsLien: '📄',
    specialWarrantyDeed: '📋',
    purchaseAgreement: '📝',
    loanAuthorization: '📝',
  };

  const renderTemplateCard = (key: string) => {
    const template = TEMPLATES[key as keyof typeof TEMPLATES];
    return (
      <div
        key={key}
        className="template-card"
        onClick={() => onSelectTemplate(key)}
      >
        <div className="card-icon">{icons[key]}</div>
        <div className="card-title">{template.title}</div>
        <div className="card-desc">{template.subtitle}</div>
        <div className="card-fields">{template.sections.flatMap((s) => s.fields).length} fields</div>
        <div className="card-arrow">Fill out form →</div>
      </div>
    );
  };

  return (
    <div className="view active" id="view-home">
      <div className="home-hero">
        <h1>Document Generator</h1>
        <p>Select a template below to fill in the fields and generate your document.</p>
      </div>

      <div className="home-section">
        <div className="home-section-header">
          <h2>Lending Templates</h2>
          <p>Loan, note, deed of trust, and payoff documents.</p>
        </div>
        <div className="cards-grid">
          {lendingTemplates.map(renderTemplateCard)}
        </div>
      </div>

      <div className="home-section">
        <div className="home-section-header">
          <h2>Transaction Coordination</h2>
          <p>Closing and conveyance documents for coordination workflows.</p>
        </div>
        <div className="cards-grid">
          {transactionTemplates.map(renderTemplateCard)}
        </div>
      </div>

      <div className="home-section">
        <div className="home-section-header">
          <h2>Acquisitions</h2>
          <p>Purchase and acquisition documents used for deal intake and lender coordination.</p>
        </div>
        <div className="cards-grid">
          {acquisitionTemplates.map(renderTemplateCard)}
        </div>
      </div>
    </div>
  );
};
