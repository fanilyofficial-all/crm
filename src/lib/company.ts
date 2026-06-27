// ── Company Configuration ────────────────────────────────────────────────────
// Edit this file to configure your company details.
// These values are used across invoices, proforma documents, and the AI assistant.

export const COMPANY = {
  // Display name — used in invoice/proforma headings and signatures
  name: "YOUR COMPANY NAME",

  // Registered address (shown on invoices)
  address: "Your registered address, City, State, PIN",

  // GST Identification Number
  gstin: "YOUR_GSTIN",

  // Contact
  email: "info@yourcompany.com",
  phone: "+91 XXXXX XXXXX",

  // Name printed as authorized signatory on invoices/proforma
  authorizedSignatory: "Authorized Signatory Name",

  // Bank details — shown on invoices and proforma
  bank: {
    name: "Your Bank Name",
    branch: "Your Branch",
    accountHolder: "YOUR COMPANY NAME",
    accountNumber: "XXXXXXXXXXXX",
    ifsc: "XXXXNNNNNN",
    type: "Current",
  },

  // Used in the Harvey AI assistant system prompt
  businessDescription: "a business",
  location: "India",
};

// App metadata
export const APP_NAME = "Fanily CRM";
export const APP_DESCRIPTION = "Operations CRM for your business";
