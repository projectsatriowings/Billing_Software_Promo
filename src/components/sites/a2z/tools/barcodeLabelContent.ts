import { BarcodeFormat } from "@/lib/tools/barcodeLabelEngine";

export interface BarcodeExamplePreset {
  label: string;
  productName: string;
  barcodeValue: string;
  format: BarcodeFormat;
  sku: string;
  mrp: string;
  sellingPrice: string;
  brandName: string;
}

export interface BarcodeGuideStep {
  num: string;
  phase: string;
  title: string;
  desc: string;
}

export interface BarcodeFaqItem {
  q: string;
  a: string;
}

export const BARCODE_EXAMPLE_PRESETS: BarcodeExamplePreset[] = [
  {
    label: "CODE 128 · Notebook",
    productName: "Notebook",
    barcodeValue: "NOTEBOOK001",
    format: "CODE128",
    sku: "NB-001",
    mrp: "80",
    sellingPrice: "70",
    brandName: "ClassMate",
  },
  {
    label: "EAN-13 · Retail Item",
    productName: "Organic Rice",
    barcodeValue: "4006381333931",
    format: "EAN13",
    sku: "RICE001",
    mrp: "120",
    sellingPrice: "100",
    brandName: "NatureFresh",
  },
  {
    label: "UPC-A · Packaged Goods",
    productName: "Almond Butter 250g",
    barcodeValue: "036000291452",
    format: "UPC",
    sku: "ALM-250",
    mrp: "350",
    sellingPrice: "320",
    brandName: "PureFoods",
  },
  {
    label: "QR Code · Product Tag",
    productName: "Cotton Kurta (Size L)",
    barcodeValue: "PRODUCT-001",
    format: "QR",
    sku: "KRT-L-01",
    mrp: "1299",
    sellingPrice: "999",
    brandName: "Atriowings Apparel",
  },
];

export const SAMPLE_CSV_CONTENT = `productName,barcodeValue,format,sku,mrp,sellingPrice,brandName,copies
Organic Rice,4006381333931,EAN13,RICE001,120,100,NatureFresh,4
Notebook,NOTEBOOK001,CODE128,NB-001,80,70,StationeryCo,6
Cotton Kurta,PRODUCT-001,QR,KRT-001,1299,999,Vastra,2`;

export const BARCODE_STUDIO_STEPS: BarcodeGuideStep[] = [
  {
    num: "01",
    phase: "Step 1",
    title: "Enter Product & Code Details",
    desc: "Add your product name, barcode value, and optional details such as SKU, MRP, selling price, brand, or batch dates.",
  },
  {
    num: "02",
    phase: "Step 2",
    title: "Choose Barcode or QR Format",
    desc: "Pick CODE 128 for internal shop codes, EAN-13 or UPC-A with automatic check-digit validation, or QR Code for 2D tags.",
  },
  {
    num: "03",
    phase: "Step 3",
    title: "Customize Label Layout",
    desc: "Select Small (50 × 25 mm), Medium (60 × 40 mm), Large (100 × 50 mm), or custom mm dimensions and toggle visible fields.",
  },
  {
    num: "04",
    phase: "Step 4",
    title: "Download or Print Multi-Label Sheet",
    desc: "Download individual SVG/PNG barcodes, export a vector PDF label sheet, or add multiple products with copy counts to print.",
  },
];

export const BARCODE_STUDIO_FAQS: BarcodeFaqItem[] = [
  {
    q: "Does generating an EAN-13 or UPC-A barcode here register my product with GS1?",
    a: "No. This studio visually encodes the barcode number you enter into a scannable image. It does not register products with GS1 or issue official globally unique retail GTIN numbers. For internal store inventory and shelf tags, CODE 128 is recommended.",
  },
  {
    q: "Which barcode format should I choose for my retail or clothing store?",
    a: "Use CODE 128 for internal shop codes, SKUs, and textile tags because it supports letters and numbers compactly. Use EAN-13 (13 digits) or UPC-A (12 digits) only when encoding valid numeric retail codes with accurate check digits. Use QR Code when you want customers or staff to scan text, product links, or longer identifiers.",
  },
  {
    q: "Why does EAN-13 or UPC-A reject certain 12-digit or 13-digit numbers?",
    a: "Both EAN-13 and UPC-A reserve the final digit as a mathematical check digit. If the last digit does not match the GS1 check-digit calculation for the preceding digits, scanners would reject the barcode—so this tool validates it upfront and tells you the expected check digit.",
  },
  {
    q: "Will printed labels match the exact millimetre size I selected?",
    a: "The print layout and PDF export specify exact millimetre dimensions (such as 50 × 25 mm or 60 × 40 mm). Actual physical output size depends on your browser print scaling (choose 'Actual Size' / '100%' rather than 'Fit to Page') and your printer's paper/label driver calibration.",
  },
  {
    q: "Can I print multiple products with different copy counts on one sheet?",
    a: "Yes. Add each product to the Multi-Product Label List, set the desired number of copies for each item (or import a CSV list), and click 'Print All Labels' or 'Download Sheet PDF'.",
  },
  {
    q: "Is my product catalog or pricing data uploaded to a server?",
    a: "No. All barcode encoding, QR generation, CSV parsing, PNG/SVG image exports, and PDF label sheet generation run completely inside your browser.",
  },
];
