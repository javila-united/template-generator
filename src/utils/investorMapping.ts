import type { InvestorWireInfo } from '../data/investors';
import type { TemplateValues } from '../types/templates';

export const investorFieldMappings: Record<string, keyof InvestorWireInfo> = {
  // Lender/Investor names
  LENDER_NAME: 'investorName',
  BORROWER_NAME: 'investorName',
  PROTECTEDSERIES_NAME: 'investorName',
  'Investor\'s Name': 'investorName',

  // Bank details
  bankName: 'bankName',
  BANK_NAME: 'bankName',

  // Account info
  accountNumber: 'accountNumber',
  ACCOUNT_NUMBER: 'accountNumber',
  accountName: 'accountName',
  ACCOUNT_NAME: 'accountName',

  // Routing/ABA
  abaRoutingNumber: 'abaRoutingNumber',
  ABA_ROUTING_NUMBER: 'abaRoutingNumber',
  trc: 'trc',
  TRC: 'trc',

  // Address info
  'Investor\'s Address': 'recipientAddress',
  LENDER_ADDRESS: 'recipientAddress',
  recipientAddress: 'recipientAddress',
  bankAddress: 'bankAddress',
};

export function applyInvestorData(
  investor: InvestorWireInfo,
  currentValues: TemplateValues
): TemplateValues {
  const updated = { ...currentValues };

  // Auto-fill known investor fields
  const fieldMappings = {
    LENDER_NAME: investor.investorName,
    'Investor\'s Name': investor.investorName,
    BORROWER_NAME: investor.investorName,
    PROTECTEDSERIES_NAME: investor.investorName,
    'Investor\'s Address': investor.recipientAddress,
    LENDER_ADDRESS: investor.recipientAddress,
  };

  Object.entries(fieldMappings).forEach(([key, value]) => {
    if (key in currentValues && !currentValues[key]) {
      updated[key] = value;
    }
  });

  return updated;
}

export function findMatchingInvestor(
  value: string,
  investors: InvestorWireInfo[]
): InvestorWireInfo | undefined {
  return investors.find(
    (inv) =>
      inv.investorName.toLowerCase().includes(value.toLowerCase()) ||
      inv.accountName.toLowerCase().includes(value.toLowerCase())
  );
}
