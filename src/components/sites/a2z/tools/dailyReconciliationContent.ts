export interface ReconciliationGuideStep {
  num: string;
  phase: string;
  title: string;
  desc: string;
}

export interface ReconciliationFaqItem {
  q: string;
  a: string;
}

export const RECONCILIATION_STEPS: ReconciliationGuideStep[] = [
  {
    num: "01",
    phase: "Step 1",
    title: "Enter Business & Opening Cash",
    desc: "Confirm the reconciliation date, optionally add your business name, and enter the opening cash balance in your drawer at the start of the day.",
  },
  {
    num: "02",
    phase: "Step 2",
    title: "Record Cash Movements & Count",
    desc: "Enter cash sales, expenses, refunds, bank deposits, and actual closing cash—or open the optional Cash Denomination Counter to count notes and coins.",
  },
  {
    num: "03",
    phase: "Step 3",
    title: "Enter UPI & Card Totals",
    desc: "Input your billing-system UPI and card sales alongside actual collections received in your UPI app or POS terminal, plus optional settlement amounts.",
  },
  {
    num: "04",
    phase: "Step 4",
    title: "Reconcile & Download Report",
    desc: "Click Calculate / Reconcile to review cash shortages or surpluses, digital collection differences, and download, print, or copy your daily closing report.",
  },
];

export const RECONCILIATION_FAQS: ReconciliationFaqItem[] = [
  {
    q: "How is Expected Closing Cash calculated?",
    a: "Expected Closing Cash starts with your Opening Cash Balance, adds Cash Sales, Additional Cash Received, and Cash Withdrawn into the drawer (if added back for float), and subtracts Cash Expenses, Cash Refunds, and Cash Deposited into the Bank. Comparing Actual Closing Cash against this figure shows whether your drawer is matched, short, or has a surplus.",
  },
  {
    q: "Why are UPI and Card settlement amounts kept separate from collection differences?",
    a: "Payment apps and card terminals often settle funds on T+1 or next-working-day cycles and may deduct MDR or convenience fees before crediting your bank account. Treating a pending bank settlement as a collection shortage would falsely flag a loss, so this tool compares recorded sales against actual collections first and displays settlement timing or fee variances separately.",
  },
  {
    q: "Do I have to fill in the Cash Denomination Counter?",
    a: "No. The Cash Denomination Counter is completely optional. You can type your Actual Closing Cash directly if you already know the total, or expand the denomination counter to multiply ₹500 to ₹1 notes and coins automatically and apply the total with one click.",
  },
  {
    q: "How does Total Daily Collections avoid double-counting?",
    a: "Total Recorded Collections adds only Cash Sales + Recorded UPI Sales + Recorded Card Sales. Total Actual Collections adds Net Counted Cash Sales (Cash Sales adjusted for any drawer shortage or surplus) + Actual UPI Collections + Actual Card Collections. Opening cash float, bank deposits, expenses, refunds, and pending settlements are excluded from daily sales totals.",
  },
  {
    q: "What if my shop does not accept card payments or had zero expenses today?",
    a: "Any optional field you leave blank—such as Additional Cash Received, Refunds, Bank Deposits, or unused digital payment fields—is safely treated as ₹0 without producing errors.",
  },
  {
    q: "Is any of my daily cash or UPI data stored on a server?",
    a: "No. All cash, UPI, card, and denomination calculations as well as PDF exports run locally inside your browser without login, registration, or server storage.",
  },
];
