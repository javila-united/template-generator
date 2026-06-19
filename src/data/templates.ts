import type { Templates } from '../types/templates';

export const TEMPLATES: Templates = {
  rare: {
    title: "Note & Deed of Trust — RARE Template",
    subtitle: "Real American Real Estate LLC",
    file: "/templates/Note_and_DOT_RARE__Template.docx",
    sections: [
      {
        label: "Parties & Dates",
        fields: [
          { key: "Name", label: "County", hint: "Texas county where the property is located", placeholder: "e.g. Harris" },
          { key: "EFFECTIVE_DATE", label: "Effective Date", hint: "Date the Note takes effect", placeholder: "e.g. May 6, 2026" },
          { key: "EXECUTED_DATE", label: "Execution Date", hint: "Date the document is signed", placeholder: "e.g. May 6, 2026" },
        ],
      },
      {
        label: "Loan Terms",
        fields: [
          { key: "WRITTEN_AMOUNT", label: "Principal Amount", hint: "Numeric and written out", placeholder: "e.g. $150,000.00 (One Hundred Fifty Thousand Dollars)", wide: true },
          { key: "MATURITY_DATE", label: "Maturity Date", hint: "Date full payment is due", placeholder: "e.g. June 20, 2026" },
          { key: "PERCENT", label: "Flat Fee Interest %", hint: "Applied to the principal", placeholder: "e.g. 5%" },
        ],
      },
      {
        label: "Property",
        fields: [
          { key: "LEGAL_DESCRIPTION", label: "Legal Description", hint: "As it appears in county records", placeholder: "e.g. Lot 12, Block 3, Sunset Hills Subdivision, Harris County, Texas", textarea: true },
          { key: "ADDRESS", label: "Street Address", hint: "", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
        ],
      },
    ],
  },
  protected: {
    title: "Note & Deed of Trust — Protected Series",
    subtitle: "Protected Series Entity Template",
    file: "/templates/Note_and_DOT_Protected_Series__Template.docx",
    sections: [
      {
        label: "Parties & Dates",
        fields: [
          { key: "Name", label: "County", hint: "Texas county where the property is located", placeholder: "e.g. Harris" },
          { key: "EFFECTIVE_DATE", label: "Effective Date", hint: "Date the Note takes effect", placeholder: "e.g. May 6, 2026" },
          { key: "PROTECTEDSERIES_NAME", label: "Protected Series Name", hint: "Full name of the protected series entity", placeholder: "e.g. Rockwell Goldmann Properties LLC - Series A" },
          { key: "EXECUTED_DATE", label: "Execution Date", hint: "Date the document is signed", placeholder: "e.g. May 6, 2026" },
        ],
      },
      {
        label: "Loan Terms",
        fields: [
          { key: "WRITTEN_PRINCIPALAMOUNT", label: "Principal Amount", hint: "Numeric and written out", placeholder: "e.g. $150,000.00 (One Hundred Fifty Thousand Dollars)", wide: true },
          { key: "MATURITY_DATE", label: "Maturity Date", hint: "Date full payment is due", placeholder: "e.g. June 20, 2026" },
          { key: "PERCENT", label: "Flat Fee Interest %", hint: "Applied to the principal", placeholder: "e.g. 5%" },
        ],
      },
      {
        label: "Property",
        fields: [
          { key: "LEGAL_DESCRIPTION", label: "Legal Description", hint: "As it appears in county records", placeholder: "e.g. Lot 12, Block 3, Sunset Hills Subdivision, Harris County, Texas", textarea: true },
          { key: "ADDRESS", label: "Street Address", hint: "", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
          { key: "NAME", label: "Signatory Name", hint: "Name as it appears in the signature block", placeholder: "e.g. Maria Molina" },
        ],
      },
    ],
  },
  protectedSecond: {
    title: "Second Deed of Trust — Protected Series",
    subtitle: "Protected Series second lien template",
    file: "/templates/Second_DOT_Protected_Series_Template.docx",
    sections: [
      {
        label: "Parties",
        fields: [
          { key: "COUNTY_NAME", label: "County Name", hint: "Texas county where the property is located", placeholder: "e.g. Harris" },
          { key: "BORROWER_NAME", label: "Borrower Name", hint: "Protected series borrower name", placeholder: "e.g. Goldstone Acquisition Group" },
          { key: "SERIES_NAME", label: "Series Name", hint: "Series entity name used in the acknowledgment", placeholder: "e.g. Goldstone Acquisition Group" },
          { key: "SIGNATORY", label: "Signatory", hint: "Name used in the signature block", placeholder: "e.g. Maria Molina" },
          { key: "EXECUTION_MONTH", label: "Execution Month", hint: "Month name used in the execution clause", placeholder: "e.g. May" },
        ],
      },
      {
        label: "Loan Amount",
        fields: [
          { key: "WRITTEN_AMOUNT", label: "Written Amount", hint: "Dollar amount written out in words", placeholder: "e.g. One Hundred Fifty Thousand", wide: true },
          { key: "CENTS_AMOUNT", label: "Cents Amount", hint: "Cents only, for the /100 portion", placeholder: "e.g. 00" },
          { key: "AMOUNT", label: "Numeric Amount", hint: "Whole dollar amount used inside parentheses", placeholder: "e.g. 150000" },
        ],
      },
      {
        label: "Property",
        fields: [
          { key: "LEGAL_DESCRIPTION", label: "Legal Description", hint: "As it appears in county records", placeholder: "e.g. Lot 12, Block 3, Sunset Hills Subdivision, Harris County, Texas", textarea: true },
          { key: "ADDRESS", label: "Property Address", hint: "Street address of the property", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
        ],
      },
    ],
  },
  loan: {
    title: "Capital Loan Agreement — Investors",
    subtitle: "Short-term investor funding agreement",
    file: "/templates/TEMPLATE_CAPITAL_LOAN_AGREEMENT_Investors.docx",
    sections: [
      {
        label: "Investor Details",
        fields: [
          { key: "Investor's Name", label: "Investor's Name", hint: "Full legal name of the investor", placeholder: "e.g. John Smith" },
          { key: "Investor's Address", label: "Investor's Address", hint: "Full mailing address of the investor", placeholder: "e.g. 456 Oak Ave, Dallas, TX 75201" },
          { key: "DATE", label: "Agreement Date", hint: "Date the agreement is executed", placeholder: "e.g. May 6, 2026" },
        ],
      },
      {
        label: "Loan Terms",
        fields: [
          { key: "AMOUNT", label: "Principal Amount", hint: "Numbers only; written amount is generated automatically", placeholder: "e.g. 150,000.00" },
          { key: "INTEREST_RATE", label: "Interest Rate (%)", hint: "Used to calculate the template total automatically", placeholder: "e.g. 5" },
          { key: "WRITTEN_DATE", label: "Loan Term (written)", hint: "Written-out number of calendar days", placeholder: "e.g. Forty-Five" },
          { key: "MATURITY_DATE", label: "Maturity Date", hint: "Date the repayment is due", placeholder: "e.g. June 20, 2026" },
        ],
      },
    ],
  },
  loanAgreement: {
    title: "Loan Agreement",
    subtitle: "Renewal-focused agreement with conditional date history",
    file: "/templates/LOAN_AGREEMENT_Template.docx",
    alternateFiles: {
      IS_OCANDO_FAMILY: "/templates/LOAN_AGREEMENT_Ocando_Template.docx",
    },
    sections: [
      {
        label: "Iteration",
        fields: [
          {
            key: "IS_OCANDO_FAMILY",
            label: "Is this for Ocando Family?",
            hint: "Checked uses the Ocando Family version of the template",
            type: "checkbox",
            checkboxLabel: "Use Ocando Family template",
            required: false,
          },
          {
            key: "IS_FIRST_ITERATION",
            label: "Is this the first iteration of the document?",
            hint: "Choose Yes to hide Date History and keep Renewal Date as entered",
            type: "radio",
            defaultValue: "yes",
            options: [
              { value: "yes", label: "Yes, first iteration" },
              { value: "no", label: "No, this is a renewal" },
            ],
          },
        ],
      },
      {
        label: "Lender",
        fields: [
          { key: "LENDER_NAME", label: "Lender Name", hint: "Name shown at the top and signature area", placeholder: "e.g. Rockwell Goldmann Properties LLC" },
          { key: "LENDER_ADDRESS", label: "Lender Address", hint: "Mailing address of the lender", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
        ],
      },
      {
        label: "Dates",
        fields: [
          { key: "LOAN_DATE", label: "Loan Date", hint: "Main date used near the document title", placeholder: "e.g. May 21st" },
          { key: "MATURITY_DATE", label: "Maturity Date", hint: "Date shown for the maturity reference", placeholder: "e.g. July 5th, 2026" },
          { key: "WRITTEN_DATE", label: "Written Date / Days", hint: "Written wording used for the loan term", placeholder: "e.g. Forty-Five (45)" },
          {
            key: "DATE_HISTORY",
            label: "Date History",
            hint: "Prior renewal dates, separated naturally as they should appear in the sentence",
            placeholder: "e.g. June 15th, 2026, September 15th, 2026",
            visibleWhen: (values) => values.IS_FIRST_ITERATION === "no",
            requiredWhen: (values) => values.IS_FIRST_ITERATION === "no",
          },
          { key: "RENEWAL_DATE", label: "Renewal Date", hint: "Most recent renewal date", placeholder: "e.g. December 15th, 2026" },
        ],
      },
      {
        label: "Loan Terms",
        fields: [
          { key: "LOAN_AMOUNT", label: "Loan Amount", hint: "Numbers only; written amount is generated automatically", placeholder: "e.g. 80,000" },
          { key: "INTEREST_PERCENT", label: "Interest Percent", hint: "Enter the percent without the % sign if you prefer", placeholder: "e.g. 5" },
          {
            key: "SCHEDULE_TYPE",
            label: "Is this scheduled?",
            hint: "Controls the periodic payment clause",
            type: "radio",
            defaultValue: "no",
            options: [
              { value: "yes", label: "Yes, scheduled" },
              { value: "no", label: "No, not scheduled" },
            ],
          },
          { key: "LOAN_AGREEMENT_DETAILS", label: "Loan Agreement Details", hint: "Additional terms that appear in the body of the agreement", placeholder: "e.g. Borrower may prepay without penalty.", textarea: true },
        ],
      },
    ],
  },
  payoff1: {
    title: "Payoff Letter — 1 Lien",
    subtitle: "Single Deed of Trust payoff statement",
    file: "/templates/Payoff_Letter__Template_1_Lien.docx",
    sections: [
      {
        label: "Borrower & Property",
        fields: [
          { key: "DATE", label: "Letter Date", hint: "Date of this payoff letter", placeholder: "e.g. May 6, 2026" },
          { key: "PROTECTEDSERIES_NAME", label: "Protected Series / Borrower Name", hint: "Entity or person name", placeholder: "e.g. Rockwell Goldmann Properties LLC - Series A" },
          { key: "ADDRESS", label: "Property Address", hint: "Address of the subject property", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
          { key: "EXECUTION_DATE", label: "Note Execution Date", hint: "Date the original note was signed", placeholder: "e.g. March 15, 2026" },
          { key: "EFFECTIVE_DATE", label: "Effective Date", hint: "Effective date of the payoff", placeholder: "e.g. May 6, 2026" },
          { key: "GOODTHROUGH_DATE", label: "Good Through Date", hint: "Date through which payoff is valid", placeholder: "e.g. May 20, 2026" },
          { key: "PROJECTEDPAYOFF_DATE", label: "Projected Payoff Date", hint: "Expected date of full payoff", placeholder: "e.g. May 20, 2026" },
        ],
      },
      {
        label: "Payoff Amounts — First Deed of Trust",
        fields: [
          { key: "PRINCIPAL_AMOUNT", label: "Principal Amount", hint: "Outstanding principal balance", placeholder: "e.g. 150,000.00" },
          { key: "INTEREST_AMOUNT", label: "Interest Amount", hint: "Accrued interest", placeholder: "e.g. 7,500.00" },
          { key: "TOTAL_AMOUNT", label: "Total Payoff", hint: "Principal + interest", placeholder: "e.g. 157,500.00" },
        ],
      },
    ],
  },
  payoff2: {
    title: "Payoff Letter — 2 Liens",
    subtitle: "First and Second Deed of Trust payoff statement",
    file: "/templates/Payoff_Letter_Template_2_Lien.docx",
    sections: [
      {
        label: "Borrower & Property",
        fields: [
          { key: "DATE", label: "Letter Date", hint: "Date of this payoff letter", placeholder: "e.g. May 6, 2026" },
          { key: "PROTECTEDSERIES_NAME", label: "Protected Series / Borrower Name", hint: "Entity or person name", placeholder: "e.g. Rockwell Goldmann Properties LLC - Series A" },
          { key: "ADDRESS", label: "Property Address", hint: "Address of the subject property", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
          { key: "EXECUTE_DATE", label: "Note Execution Date", hint: "Date the original note was signed", placeholder: "e.g. March 15, 2026" },
          { key: "EFFECTIVE_DATE", label: "Effective Date", hint: "Effective date of the payoff", placeholder: "e.g. May 6, 2026" },
          { key: "GOODTHROUGH_DATE", label: "Good Through Date", hint: "Date through which payoff is valid", placeholder: "e.g. May 20, 2026" },
          { key: "PROJECTEDPAYOFF_DATE", label: "Projected Payoff Date", hint: "Expected date of full payoff", placeholder: "e.g. May 20, 2026" },
        ],
      },
      {
        label: "First Deed of Trust",
        fields: [
          { key: "PRINCIPAL_AMOUNT", label: "Principal Amount", hint: "Outstanding principal balance (1st lien)", placeholder: "e.g. 150,000.00" },
          { key: "INTEREST_AMOUNT", label: "Interest Amount", hint: "Accrued interest (1st lien)", placeholder: "e.g. 7,500.00" },
          { key: "TOTAL_AMOUNT", label: "Total (1st Lien)", hint: "Principal + interest (1st lien)", placeholder: "e.g. 157,500.00" },
        ],
      },
      {
        label: "Second Deed of Trust",
        fields: [
          { key: "PRINCIPAL_AMOUNT2", label: "Principal Amount", hint: "Outstanding principal balance (2nd lien)", placeholder: "e.g. 50,000.00" },
          { key: "INTEREST_AMOUNT2", label: "Interest Amount", hint: "Accrued interest (2nd lien)", placeholder: "e.g. 2,500.00" },
          { key: "TOTAL_AMOUNT2", label: "Total (2nd Lien)", hint: "Principal + interest (2nd lien)", placeholder: "e.g. 52,500.00" },
          { key: "TOTAL_PAYOFF", label: "TOTAL PAYOFF", hint: "Combined payoff of both liens", placeholder: "e.g. 210,000.00" },
        ],
      },
    ],
  },
  warrantyDeed: {
    title: "Warranty Deed",
    subtitle: "Transaction coordination deed transfer template",
    file: "/templates/Warranty Deed-Template.docx",
    sections: [
      {
        label: "Parties",
        fields: [
          { key: "NAME_OF_SELLER", label: "Name of Seller", hint: "Grantor/seller name used throughout the deed", placeholder: "e.g. Maria Molina" },
          { key: "BUYING_ENITY", label: "Buying Entity", hint: "Keep template spelling as-is for compatibility", placeholder: "e.g. Rockwell Goldmann Properties LLC" },
          { key: "Address_of_Buying_Entity", label: "Buying Entity Address", hint: "Mailing address for the grantee", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
        ],
      },
      {
        label: "Property",
        fields: [
          { key: "COUNTY", label: "County", hint: "Used in standard and lowercase form automatically", placeholder: "e.g. Harris" },
          { key: "Property_Address", label: "Property Address", hint: "Street address of the conveyed property", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
          { key: "Long_Legal_Description", label: "Long Legal Description", hint: "Full legal description exactly as recorded", placeholder: "e.g. Lot 12, Block 3, Sunset Hills Subdivision, Harris County, Texas", textarea: true },
        ],
      },
    ],
  },
  warrantyDeedVendorsLien: {
    title: "Warranty Deed with Vendor's Lien",
    subtitle: "Transaction coordination deed with seller financing language",
    file: "/templates/WD_with_Vendors_Lien-Template.docx",
    sections: [
      {
        label: "Transaction",
        fields: [
          { key: "GF_Number", label: "GF Number", hint: "File or reference number shown at the top of the deed", placeholder: "e.g. GF-2026-00123" },
          { key: "COUNTY", label: "County", hint: "County where the property is located", placeholder: "e.g. Harris" },
        ],
      },
      {
        label: "Parties",
        fields: [
          { key: "Grantor_Name", label: "Grantor Name", hint: "Seller/grantor name used throughout the deed", placeholder: "e.g. Maria Molina" },
          { key: "Grantee_Name", label: "Grantee Name", hint: "Buyer/grantee name receiving title", placeholder: "e.g. Rockwell Goldmann Properties LLC" },
          { key: "Grantee_Address", label: "Grantee Address", hint: "Mailing address of the grantee", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
          { key: "Lender_Name", label: "Lender Name", hint: "Lender name used in the vendor's lien language", placeholder: "e.g. Rockwell Goldmann Properties LLC" },
        ],
      },
      {
        label: "Loan & Property",
        fields: [
          { key: "Loan_Amount_Numeric", label: "Loan Amount (numeric)", hint: "Amount shown numerically in the lien clause", placeholder: "e.g. 150,000.00" },
          { key: "Property_Address", label: "Property Address", hint: "Common address of the conveyed property", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
          { key: "LONG_LEGAL_DESCRIPTION", label: "Long Legal Description", hint: "Full legal description exactly as recorded", placeholder: "e.g. Lot 12, Block 3, Sunset Hills Subdivision, Harris County, Texas", textarea: true },
        ],
      },
    ],
  },
  specialWarrantyDeed: {
    title: "Special Warranty Deed",
    subtitle: "Transaction coordination special warranty deed template",
    file: "/templates/Special_WD-Template.docx",
    sections: [
      {
        label: "Transaction",
        fields: [
          { key: "GF_NUMBER", label: "GF Number", hint: "File or reference number shown at the top of the deed", placeholder: "e.g. GF-2026-00123" },
          { key: "COUNTY", label: "County", hint: "Used in standard and uppercase form automatically", placeholder: "e.g. Harris" },
        ],
      },
      {
        label: "Parties",
        fields: [
          { key: "GRANTOR_NAME", label: "Grantor Name", hint: "Seller/grantor name used throughout the deed", placeholder: "e.g. Maria Molina" },
          { key: "Grantee_Name", label: "Grantee Name", hint: "Buyer/grantee name receiving title", placeholder: "e.g. Rockwell Goldmann Properties LLC" },
          { key: "Grantee_Address", label: "Grantee Address", hint: "Mailing address of the grantee", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
        ],
      },
      {
        label: "Property",
        fields: [
          { key: "Property_Address", label: "Property Address", hint: "Common address of the conveyed property", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
          { key: "LONG_LEGAL_DESCRIPTION", label: "Long Legal Description", hint: "Full legal description exactly as recorded", placeholder: "e.g. Lot 12, Block 3, Sunset Hills Subdivision, Harris County, Texas", textarea: true },
        ],
      },
    ],
  },
  purchaseAgreement: {
    title: "Purchase Agreement",
    subtitle: "Transaction coordination purchase contract template",
    file: "/templates/Purchase_Agreement_template.docx",
    sections: [
      {
        label: "Parties",
        fields: [
          { key: "PARTY_NAMES", label: "Party Names", hint: "Seller party name(s) used in the agreement body", placeholder: "e.g. John Doe and Jane Doe" },
          { key: "SELLER_NAME", label: "Seller Name", hint: "Seller name used in the signature block", placeholder: "e.g. John Doe" },
          { key: "PROTECTED_SERIES", label: "Protected Series", hint: "Buyer/protected series name", placeholder: "e.g. Rockwell Goldmann Properties LLC - Series A" },
        ],
      },
      {
        label: "Property",
        fields: [
          { key: "SUBJECT_PROPERTY", label: "Subject Property", hint: "Property address or identifying description used near the top", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
          { key: "LEGAL_DESCRIPTION", label: "Legal Description", hint: "Full legal description exactly as recorded", placeholder: "e.g. Lot 12, Block 3, Sunset Hills Subdivision, Harris County, Texas", textarea: true },
          { key: "CLOSING_DATE", label: "Closing Date", hint: "Date shown for closing", placeholder: "e.g. June 20, 2026" },
        ],
      },
      {
        label: "Financial Terms",
        fields: [
          {
            key: "MORTGAGE_OPTIONS",
            label: "Mortgage Options",
            hint: "Select the label used before the mortgage amount",
            type: "select",
            options: [
              { value: "Existing Mortgages", label: "Existing Mortgages" },
              { value: "Existing Taxes", label: "Existing Taxes" },
              { value: "Approximate Existing Taxes", label: "Approximate Existing Taxes" },
              { value: "Approximate Existing Mortgages", label: "Approximate Existing Mortgages" },
            ],
          },
          { key: "EXISTING_MORTGAGES", label: "Existing Mortgages / Taxes Amount", hint: "Dollar amount shown after the mortgage option label", placeholder: "e.g. 150,000.00" },
          {
            key: "CASH_OPTIONS",
            label: "Cash Options",
            hint: "Select the label used before the total cash amount",
            type: "select",
            options: [
              { value: "Total Cash To Seller", label: "Total Cash To Seller" },
              { value: "Total Cash", label: "Total Cash" },
              { value: "Total Purchase Price", label: "Total Purchase Price" },
            ],
          },
          { key: "TOTAL_CASH", label: "Total Cash", hint: "Dollar amount shown after the cash option label", placeholder: "e.g. 225,000.00" },
          { key: "DEPOSIT_AMOUNT", label: "Deposit Amount", hint: "Dollar amount of the earnest money deposit", placeholder: "e.g. 10,000.00" },
        ],
      },
    ],
  },
  loanAuthorization: {
    title: "Loan Authorization",
    subtitle: "Lender authorization template",
    file: "/templates/Loan_Authorization_Template.docx",
    sections: [
      {
        label: "Authorization Date",
        fields: [
          { key: "day", label: "Day", hint: "Day of the month used in the authorization date", placeholder: "e.g. 3" },
          { key: "month", label: "Month", hint: "Month name used in the authorization date", placeholder: "e.g. June" },
          { key: "year", label: "Year", hint: "Year used in the authorization date", placeholder: "e.g. 2026" },
        ],
      },
      {
        label: "Loan Details",
        fields: [
          { key: "BORROWER_NAME", label: "Borrower Name", hint: "Borrower name exactly as it should appear", placeholder: "e.g. Maria Molina" },
          { key: "SELLER_NAME", label: "Seller Name", hint: "Seller name used in the authorization text", placeholder: "e.g. John Doe" },
          { key: "LENDER_NAME", label: "Lender Name", hint: "Lender or servicer name", placeholder: "e.g. Rockwell Goldmann Properties LLC" },
          { key: "LOAN_NUMBER", label: "Loan Number", hint: "Loan reference number", placeholder: "e.g. 123456789" },
          { key: "PROPERTY)_NAME", label: "Property Name", hint: "Property name or subject property description", placeholder: "e.g. 123 Main St, Houston, TX 77001" },
        ],
      },
    ],
  },
};
