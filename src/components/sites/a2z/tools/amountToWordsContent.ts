export interface AmountQuickExample {
  raw: string;
  label: string;
}

export interface AmountReferenceRow {
  raw: string;
  amount: string;
  words: string;
}

export interface AmountGuideStep {
  num: string;
  phase: string;
  title: string;
  desc: string;
}

export interface AmountFaqItem {
  q: string;
  a: string;
}

export const QUICK_EXAMPLES: AmountQuickExample[] = [
  { raw: "500", label: "₹500" },
  { raw: "1000", label: "₹1,000" },
  { raw: "5000", label: "₹5,000" },
  { raw: "10000", label: "₹10,000" },
  { raw: "50000", label: "₹50,000" },
  { raw: "100000", label: "₹1,00,000" },
  { raw: "1000000", label: "₹10,00,000" },
];

export const REFERENCE_EXAMPLES: AmountReferenceRow[] = [
  {
    raw: "1250",
    amount: "₹1,250",
    words: "One Thousand Two Hundred Fifty Rupees Only",
  },
  {
    raw: "25500",
    amount: "₹25,500",
    words: "Twenty-Five Thousand Five Hundred Rupees Only",
  },
  {
    raw: "125000",
    amount: "₹1,25,000",
    words: "One Lakh Twenty-Five Thousand Rupees Only",
  },
  {
    raw: "1250000",
    amount: "₹12,50,000",
    words: "Twelve Lakh Fifty Thousand Rupees Only",
  },
  {
    raw: "12550000",
    amount: "₹1,25,50,000",
    words: "One Crore Twenty-Five Lakh Fifty Thousand Rupees Only",
  },
  {
    raw: "1250.50",
    amount: "₹1,250.50",
    words: "One Thousand Two Hundred Fifty Rupees and Fifty Paise Only",
  },
];

export const AMOUNT_TO_WORDS_STEPS: AmountGuideStep[] = [
  {
    num: "01",
    phase: "Step 1",
    title: "Enter Any Amount",
    desc: "Type or paste a numeric amount (including decimals up to two places) or click a quick preset like ₹1,00,000.",
  },
  {
    num: "02",
    phase: "Step 2",
    title: "Choose Currency",
    desc: "Keep Indian Rupee (₹) for Lakh/Crore numbering, or swap to US Dollar ($), Euro (€), or British Pound (£).",
  },
  {
    num: "03",
    phase: "Step 3",
    title: "Pick Output Format",
    desc: "Switch between Standard invoice text, Cheque format (Rupees ... Only), or explicit With Paise / Subunit output.",
  },
  {
    num: "04",
    phase: "Step 4",
    title: "Copy & Use Anywhere",
    desc: "Click Copy Words to paste the exact wording directly into tax invoices, bank cheques, vouchers, or payment receipts.",
  },
];

export const AMOUNT_TO_WORDS_FAQS: AmountFaqItem[] = [
  {
    q: "How does Indian Rupee numbering differ from US/International numbering?",
    a: "The Indian numbering system groups digits after thousands into Lakhs (1,00,000) and Crores (1,00,00,000), whereas US Dollar, Euro, and British Pound use Millions (1,000,000) and Billions (1,000,000,000). This converter automatically uses the right grouping and subunit names for the selected currency.",
  },
  {
    q: "How are decimal paise amounts converted?",
    a: "Up to two decimal places are converted using exact integer arithmetic without floating-point rounding bugs. For example, ₹1,250.50 converts to 'One Thousand Two Hundred Fifty Rupees and Fifty Paise Only', and ₹0.50 converts to 'Fifty Paise Only'.",
  },
  {
    q: "When should I use Standard vs. Cheque Format vs. With Paise?",
    a: "Use Standard format ('One Thousand Two Hundred Fifty Rupees Only') on GST tax invoices and bills. Use Cheque Format ('Rupees One Thousand Two Hundred Fifty Only') when writing Indian bank cheques. Use With Paise when your document template requires explicit subunit wording even for zero paise.",
  },
  {
    q: "Can I paste comma-formatted numbers like 1,25,000.50?",
    a: "Yes. Commas inside valid numeric amounts are handled cleanly, and the converter displays the normalized currency figure using proper Indian (en-IN) or international comma grouping.",
  },
  {
    q: "What is the maximum amount supported?",
    a: "You can convert amounts from 0 up to 99,999 Crore (999,999,999,999.99) with two decimal places. Anything above that limit or with more than two decimal places shows a clear validation message.",
  },
  {
    q: "Is any financial amount stored or sent to a server?",
    a: "No. Every conversion runs instantaneously inside your browser with zero backend API calls or data storage.",
  },
];
