export const INVOICE_GENERATOR_STEPS = [
  {
    num: "01",
    phase: "Details",
    title: "Add Business & Customer Info",
    desc: "Enter your business name and customer name. Address, phone, and GSTIN are completely optional.",
  },
  {
    num: "02",
    phase: "Items",
    title: "Add Products or Services",
    desc: "Type each item name, quantity, and rate. Line totals and the subtotal update automatically.",
  },
  {
    num: "03",
    phase: "Tax & Discount",
    title: "Apply Discount or GST (Optional)",
    desc: "Add an invoice discount if needed, or turn on Add GST to choose 0%–28% and Intra-state or Inter-state supply.",
  },
  {
    num: "04",
    phase: "Share",
    title: "Download PDF or Print",
    desc: "Review the live A4 invoice preview, then download a clean PDF or print directly from your browser.",
  },
];

export const INVOICE_GENERATOR_FAQS = [
  {
    q: "Do I need to enter a GSTIN or register an account?",
    a: "No. Registration, login, and GSTIN are not required. If your business is not GST-registered, keep the Add GST toggle turned off and generate a simple non-GST invoice.",
  },
  {
    q: "How does Intra-state vs Inter-state GST work?",
    a: "When you enable Add GST and choose Intra-state supply, the selected GST rate is split equally into CGST and SGST. When you choose Inter-state supply, the full selected GST rate is shown as IGST.",
  },
  {
    q: "Is my invoice or customer data saved on a server?",
    a: "No. Everything runs locally in your browser. Your business details, customer details, and invoice amounts are never sent to an external API or database.",
  },
  {
    q: "Does the auto-generated invoice number guarantee statutory uniqueness?",
    a: "No. The pre-filled invoice number is a convenience draft identifier. Always edit it to match your own sequential invoice register or billing records before issuing.",
  },
  {
    q: "Can I create e-invoices or e-way bills with this tool?",
    a: "No. This free utility is for generating simple A4 PDF and printable invoices. For automated GST invoicing, GSTR reports, inventory, and party ledgers, use Atriowings Billing Software.",
  },
];
