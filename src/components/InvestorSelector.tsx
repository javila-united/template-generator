import React, { useCallback, useMemo, useState } from 'react';
import { investors } from '../data/investors';
import type { InvestorWireInfo } from '../data/investors';

interface InvestorSelectorProps {
  currentValues?: any;
}

export const InvestorSelector: React.FC<InvestorSelectorProps> = () => {
  const [selectedInvestor, setSelectedInvestor] = useState<InvestorWireInfo | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const sortedInvestors = useMemo(
    () => [...investors].sort((a, b) => a.investorName.localeCompare(b.investorName)),
    []
  );

  const handleSelectInvestor = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const investorId = parseInt(e.target.value);
      const investor = sortedInvestors.find((inv) => inv.id === investorId);
      setSelectedInvestor(investor || null);
    },
    [sortedInvestors]
  );

  const handleCopyField = useCallback((text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  }, []);

  const fields = selectedInvestor
    ? [
        { label: 'Name', value: selectedInvestor.investorName },
        { label: 'Bank', value: selectedInvestor.bankName },
        { label: 'Bank Phone', value: selectedInvestor.bankPhone || '—' },
        { label: 'Bank Address', value: selectedInvestor.bankAddress || '—' },
        { label: 'ABA/Routing #', value: selectedInvestor.abaRoutingNumber || '—' },
        { label: 'TRC', value: selectedInvestor.trc || '—' },
        { label: 'Account #', value: selectedInvestor.accountNumber },
        { label: 'Account Name', value: selectedInvestor.accountName },
        { label: 'Account Type', value: selectedInvestor.accountType || '—' },
        { label: 'Recipient Address', value: selectedInvestor.recipientAddress || '—' },
        { label: 'Account Address', value: selectedInvestor.accountAddress || '—' },
        { label: 'Date', value: selectedInvestor.date },
        { label: 'Notes', value: selectedInvestor.notes || '—' },
      ]
    : [];

  return (
    <div className="investor-selector">
      <label htmlFor="investor-select">
        Investor Lookup
        <span className="hint">Select an investor to view and copy their details</span>
      </label>
      <select
        id="investor-select"
        onChange={handleSelectInvestor}
        value={selectedInvestor?.id || ''}
      >
        <option value="">— Select an investor —</option>
        {sortedInvestors.map((investor) => (
          <option key={investor.id} value={investor.id}>
            {investor.investorName} ({investor.bankName})
          </option>
        ))}
      </select>

      {selectedInvestor && (
        <div className="investor-details">
          <div className="details-grid">
            {fields.map(({ label, value }) => (
              <div key={label} className="detail-row">
                <span className="detail-label">{label}</span>
                <span className="detail-value">{value}</span>
                <button
                  type="button"
                  className={`copy-btn ${copiedField === label ? 'copied' : ''}`}
                  onClick={() => handleCopyField(value, label)}
                  title="Copy to clipboard"
                >
                  {copiedField === label ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
