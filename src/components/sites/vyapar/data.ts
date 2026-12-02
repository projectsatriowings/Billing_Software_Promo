export interface SolutionLink {
  label: string;
  href: string;
  icon: string;
}

export interface SolutionColumn {
  heading: string;
  items: SolutionLink[];
}

export const SOLUTION_COLUMNS: SolutionColumn[] = [
  {
    heading: "Business Management",
    items: [
      { label: "Accounting", href: "https://vyaparapp.in/free/small-business-accounting-software", icon: "/sites/vyapar/images/Accounting.webp" },
      { label: "Inventory", href: "https://vyaparapp.in/free/inventory-management-software", icon: "/sites/vyapar/images/Inventory.webp" },
      { label: "Invoicing", href: "https://vyaparapp.in/free/invoicing-software", icon: "/sites/vyapar/images/Invoicing.webp" },
      { label: "E-Invoice", href: "https://vyaparapp.in/free/invoicing-software/e-invoicing", icon: "/sites/vyapar/images/E-Invoice.webp" },
      { label: "POS", href: "https://vyaparapp.in/free/pos-billing-software", icon: "/sites/vyapar/images/POS.webp" },
      { label: "OCR", href: "https://vyaparapp.in/ocr-scanner-software", icon: "/sites/vyapar/images/OCR.webp" },
    ],
  },
  {
    heading: "Industry Solutions",
    items: [
      { label: "Retail", href: "https://vyaparapp.in/free/billing-software-for-retail-shop", icon: "/sites/vyapar/images/Retail.webp" },
      { label: "Pharmacy", href: "https://vyaparapp.in/free/billing-software-for-retail-shop/pharmacy", icon: "/sites/vyapar/images/Pharma.webp" },
      { label: "Grocery", href: "https://vyaparapp.in/free/billing-software-for-retail-shop/grocery-store", icon: "/sites/vyapar/images/Grocery.webp" },
      { label: "Restaurant", href: "https://vyaparapp.in/free/restaurant-billing-software", icon: "/sites/vyapar/images/Restaurant.webp" },
      { label: "Jewellery", href: "https://vyaparapp.in/free/billing-software-for-retail-shop/jewellery-shop", icon: "/sites/vyapar/images/Jewellery.webp" },
      { label: "Clothing/Apparel", href: "https://vyaparapp.in/free/billing-software-for-retail-shop/cloth-shop", icon: "/sites/vyapar/images/Clothing.webp" },
    ],
  },
  {
    heading: "Our Products",
    items: [
      { label: "Vyapar TaxOne", href: "https://taxone.vyapar.com/", icon: "/sites/vyapar/images/Taxone.webp" },
      { label: "Vyapar Flyy", href: "https://vyaparflyy.com/", icon: "/sites/vyapar/images/Flyy.webp" },
      { label: "Vyapar Table", href: "https://vyapartable.com/", icon: "/sites/vyapar/images/Table.webp" },
      { label: "NeoDove", href: "https://neodove.com/", icon: "/sites/vyapar/images/Neodove.webp" },
    ],
  },
  {
    heading: "Resources",
    items: [
      { label: "Blogs", href: "https://vyaparapp.in/blog", icon: "/sites/vyapar/images/Blogs.webp" },
      { label: "Use Cases", href: "https://vyaparapp.in/use-cases", icon: "/sites/vyapar/images/Use-Case.webp" },
      { label: "Guides", href: "https://vyaparapp.in/guides", icon: "/sites/vyapar/images/Guides.webp" },
      { label: "Success Stories", href: "https://vyaparapp.in/success-stories", icon: "/sites/vyapar/images/Testimonial.webp" },
    ],
  },
];

export const TRUST_STRIP_ITEMS = [
  {
    label: "GST-Ready Billing",
    icon: "/sites/vyapar/images/vyh-ic-gst-ready-billing.webp",
  },
  {
    label: "Secure SSL Data Protection",
    icon: "/sites/vyapar/images/vyh-ic-secure-ssl-data-protection.webp",
  },
  {
    label: "Trusted by Business Owners",
    icon: "/sites/vyapar/images/vyh-ic-trusted-by-icai-professionals.webp",
  },
  {
    label: "Used by Top Indian Business Brands",
    icon: "/sites/vyapar/images/vyh-ic-used-by-top-retail-and-manufacturing-brands.webp",
  },
];

export const LOCAL_STATS = [
  { value: "Since 2016", label: "SMB Focused" },
  { value: "1 Cr+", label: "App Downloads" },
  { value: "7-Day", label: "Customer Support" },
  { value: "9+", label: "Indian Languages" },
];

export const JOURNEY_STEPS = [
  {
    num: "01",
    time: "08:00 AM · ON THE MOVE",
    title: "Start Anywhere",
    desc: "Check stock on Vyapar billing app while travelling. Reach your shop, and your billing system is synced.",
    tag: "Multi Device Control",
    icon: "/sites/vyapar/images/Start-Anywhere.webp",
  },
  {
    num: "02",
    time: "11:00 AM · BUSY HOURS",
    title: "Role Based Access",
    desc: "Your sales staff creates bills on their own logins. You stay relaxed knowing you’ve given them role-based access.",
    tag: "Multi-User Control",
    icon: "/sites/vyapar/images/vyh-ic-role-based-access.webp",
  },
  {
    num: "03",
    time: "04:00 PM · NET DOWN",
    title: "Work Without Internet",
    desc: "Internet down? No problem. Your offline billing keeps the customer queue moving. Data syncs automatically when connected.",
    tag: "Always-On Billing",
    icon: "/sites/vyapar/images/vyh-ic-work-without-internet.webp",
  },
  {
    num: "04",
    time: "09:00 PM · CLOSING TIME",
    title: "Data Synced & Secured",
    desc: "As you close your day, your data is already secured in Google Drive. Your hard work is protected by automatic cloud backups.",
    tag: "Cloud Auto-Backup",
    icon: "/sites/vyapar/images/vyh-ic-data-synced-and-secured.webp",
  },
];

export const TESTIMONIALS = [
  {
    id: "ali",
    name: "Ali",
    role: "Gift Shop Owner",
    quote: "Switched to Vyapar. Now able to manage GST billing, barcode billing, and more in one place.",
    thumbnail: "/sites/vyapar/images/vyh-img-watch-story-ankit-kumar.webp",
    avatar: "/sites/vyapar/images/vyh-ic-ankit-kumar.webp",
    buttonText: "Watch success story · Ali",
    storyLink: "https://vyaparapp.in/success-stories",
  },
  {
    id: "kumar",
    name: "Kumar",
    role: "KJV Technologies",
    quote: "Using Vyapar for 3 years to manage GST billing, item tracking across 2 branches.",
    thumbnail: "/sites/vyapar/images/Watch-story-KJV-with-Play-button-1.webp",
    avatar: "/sites/vyapar/images/person-image-1.webp",
    buttonText: "Watch success story · Kumar",
    storyLink: "https://vyaparapp.in/success-stories",
  },
];

export const FEATURES = [
  {
    title: "Multiple Payment Options",
    desc: "Accept cash, UPI, card, or bank transfer and record all payments properly in bills. The multipayment feature of our GST billing software ensures smooth transaction tracking by automatically updating records for every sale.",
    icon: "/sites/vyapar/images/Multiple-Payment-Options.webp",
  },
  {
    title: "Discount & Tax Handling",
    desc: "Apply item-level or overall discounts and multiple tax rates within a single bill. This feature simplifies GST calculations and discounts, ensuring accurate bills in your daily billing process.",
    icon: "/sites/vyapar/images/vyh-ic-discount-and-tax-handling.webp",
  },
  {
    title: "E-invoice & E-way Bill Creation",
    desc: "Generate GST-compliant e-invoices and create e-way bills instantly from a billing platform while ensuring faster, error-free invoicing and shipment tracking for your business.",
    icon: "/sites/vyapar/images/vyh-ic-e-invoice-and-e-way-bill-creation.webp",
  },
  {
    title: "Automated Bill Numbering",
    desc: "Automatically organizes bills with unique numbers and status updates, helping businesses maintain proper records and simplify GST filing and audits.",
    icon: "/sites/vyapar/images/vyh-ic-automated-bill-numbering-and-tracking.webp",
  },
  {
    title: "WhatsApp Billing & Reminders",
    desc: "Send bills and payment reminders on WhatsApp directly to customers through our app. This allows instant sharing of bills and reminders, and helps businesses collect payments faster.",
    icon: "/sites/vyapar/images/vyh-ic-whatsapp-billing-and-reminders.webp",
  },
  {
    title: "Barcode Generator & Scanner",
    desc: "Businesses can quickly add products to bills, reducing manual effort and improving billing speed using our barcode generator and scanner feature.",
    icon: "/sites/vyapar/images/vyh-ic-barcode-generator-and-scanner.webp",
  },
  {
    title: "MRP-Based Billing",
    desc: "Automatically calculate tax based on MRP to generate accurate bills, with taxes pre-included in prices, ensuring compliance and faster checkout using the MRP billing option.",
    icon: "/sites/vyapar/images/vyh-ic-mrp-based-billing.webp",
  },
  {
    title: "Estimates & Quotations",
    desc: "Easy conversion of estimates into invoices, helping businesses save time and maintain a smooth sales-to-billing workflow without re-entering details.",
    icon: "/sites/vyapar/images/vyh-ic-estimates-and-quotations.webp",
  },
  {
    title: "Customisable Bill Formats",
    desc: "Invoice software allows you to explore and choose from various bill formats and add your shop name, logo, and details to create branded invoices that match your customer and business requirements.",
    icon: "/sites/vyapar/images/vyh-ic-customizable-invoice-formats.webp",
  },
  {
    title: "Hardware Integrations",
    desc: "Integration of EDC, Weighing Scale & thermal Printers to improve billing accuracy and speed, making Vyapar practical for high-volume businesses.",
    icon: "/sites/vyapar/images/vyh-ic-hardware-integrations.webp",
  },
  {
    title: "Bill-wise Profit Tracking",
    desc: "Provides profit insights for each bill, helping businesses understand margins better and make smarter pricing decisions for improved profitability.",
    icon: "/sites/vyapar/images/vyh-ic-bill-wise-profit-tracking.webp",
  },
  {
    title: "Delivery Challan & Order Tracking",
    desc: "Manages orders from start to finish for businesses by creating delivery challans and tracking orders efficiently, ensuring proper documentation and smooth movement of goods.",
    icon: "/sites/vyapar/images/vyh-ic-delivery-challan-and-order-tracking.webp",
  },
  {
    title: "OCR Scan to Bill",
    desc: "Users can scan and convert purchase bills into digital entries instantly using OCR scanner feature, which saves time and reduces manual data entry errors.",
    icon: "/sites/vyapar/images/vyh-ic-ocr-scan-to-bill.webp",
  },
  {
    title: "Salesman Tracking",
    desc: "Vyapar billing app includes a GPS-based salesman tracking feature to monitor field staff activity, helping businesses manage on-ground sales operations and improve team productivity.",
    icon: "/sites/vyapar/images/vyh-ic-salesman-tracking.webp",
  },
  {
    title: "Tally Data Transfer",
    desc: "Import and export Tally data easily with Vyapar GST billing software, which allows seamless data transfer from Tally, helping businesses switch to Vyapar without losing records and manage accounting alongside billing.",
    icon: "/sites/vyapar/images/vyh-ic-data-transfer.webp",
  },
];

export const BILLING_SOLUTIONS = [
  {
    id: "gst",
    title: "Accurate GST Billing & Invoicing",
    desc: "Create error-free GST invoices and generate e-invoices quickly with built-in compliance and automated tax calculations.",
    ctaText: "Explore E-invoice Software",
    ctaHref: "https://vyaparapp.in/free/invoicing-software/e-invoicing",
    icon: "/sites/vyapar/images/vyh-ic-accurate-gst-billing-and-invoicing-icon.webp",
    previewImg: "/sites/vyapar/images/Accurate-GST-Billing-Invoicing-1024x1024.webp",
    bannerImg: "/sites/vyapar/images/vyh-img-accurate-gst-billing-and-invoicing.webp",
  },
  {
    id: "inventory",
    title: "Smart Inventory Management",
    desc: "Track stock levels in real time and manage items efficiently with inventory features built into Vyapar software.",
    ctaText: "Explore Inventory Software",
    ctaHref: "https://vyaparapp.in/free/inventory-management-software",
    icon: "/sites/vyapar/images/vyh-ic-smart-inventory-management-icon.webp",
    previewImg: "/sites/vyapar/images/Smart-Inventory-Management-1024x1024.webp",
    bannerImg: "/sites/vyapar/images/vyh-img-smart-inventory-management.webp",
  },
  {
    id: "pos",
    title: "Vyapar POS Billing",
    desc: "Speed up counter sales with fast, reliable POS billing for quick checkout and a better customer experience.",
    ctaText: "Explore POS Software",
    ctaHref: "https://vyaparapp.in/free/pos-billing-software",
    icon: "/sites/vyapar/images/vyh-ic-vyapar-pos-billing-icon.webp",
    previewImg: "/sites/vyapar/images/Vyapar-POS-Billing-1024x1024.webp",
    bannerImg: "/sites/vyapar/images/vyh-img-vyapar-pos-billing.webp",
  },
  {
    id: "reports",
    title: "Professional Reports",
    desc: "Get complete business insights with powerful business reports that simplify accounting and financial tracking.",
    ctaText: "Explore Accounting Software",
    ctaHref: "https://vyaparapp.in/free/small-business-accounting-software",
    icon: "/sites/vyapar/images/vyh-ic-professional-reports-icon.webp",
    previewImg: "/sites/vyapar/images/Financial-Reports-1-1024x1024.webp",
    bannerImg: "/sites/vyapar/images/vyh-img-financial-reports.webp",
  },
];

export const SETUP_STEPS = [
  {
    step: 1,
    title: "Download and Explore Free Trial",
    desc: "Try Vyapar software for free and explore its premium features.",
    image: "/sites/vyapar/images/Accurate-GST-Billing-Invoicing-1024x1024.webp",
  },
  {
    step: 2,
    title: "Set Up Business & Add Items",
    desc: "Enter business details and add products or services with prices and GST.",
    image: "/sites/vyapar/images/Smart-Inventory-Management-1024x1024.webp",
  },
  {
    step: 3,
    title: "Customize & Create Bills",
    desc: "Select invoice format, add details, and start generating bills.",
    image: "/sites/vyapar/images/Vyapar-POS-Billing-1024x1024.webp",
  },
  {
    step: 4,
    title: "Explore Reports",
    desc: "View sales, stock, and profit reports to track performance.",
    image: "/sites/vyapar/images/Financial-Reports-1-1024x1024.webp",
  },
];

export const IMPACT_STATS = [
  {
    value: "5,00,000+",
    label: "Bills Created Today*",
    icon: "/sites/vyapar/images/vyh-ic-invoices-created-today-500000.webp",
  },
  {
    value: "10,125+",
    label: "GST Returns Prepared*",
    icon: "/sites/vyapar/images/vyh-ic-gst-returns-prepared-10125.webp",
  },
  {
    value: "1.5 Cr+",
    label: "Businesses Using Vyapar",
    icon: "/sites/vyapar/images/vyh-ic-businesses-using-vyapar-1.5-cr.webp",
  },
];

export const SMART_GROWTH_TABS = [
  {
    id: "online",
    tabLabel: "Sell Online",
    title: "Sell Your Products Online Easily",
    desc: "Create your own online store & share the store link with customers and start selling online instantly.",
    image: "/sites/vyapar/images/vyh-img-sell-your-products-online-easily.webp",
    showcaseImg: "/sites/vyapar/images/Sell-Your-Products-Online-Easily-1024x571.webp",
  },
  {
    id: "whatsapp",
    tabLabel: "WhatsApp Marketing",
    title: "Connect with Customers Directly",
    desc: "Vyapar helps you do WhatsApp marketing in a simple way — share bills, order updates, offers and promotional messages in just a few clicks.",
    image: "/sites/vyapar/images/vyh-img-connect-with-customers-directly.webp",
    showcaseImg: "/sites/vyapar/images/vyh-img-connect-with-customers-directly.webp",
  },
  {
    id: "ads",
    tabLabel: "Smart Ads",
    title: "Promote Your Business Easily",
    desc: "Vyapar Smart Ads promote your business to the right audience without marketing skills — create simple ads for your products and offers on WhatsApp.",
    image: "/sites/vyapar/images/vyh-img-promote-your-business-easily.webp",
    showcaseImg: "/sites/vyapar/images/vyh-img-promote-your-business-easily.webp",
  },
];

export const INDIAN_LANGUAGES = [
  "हिंदी",
  "English",
  "தமிழ்",
  "తెలుగు",
  "मराठी",
  "ગુજરાતી",
  "বাংলা",
  "ಕನ್ನಡ",
  "മലയാളം",
];

export const PUBLICATIONS = [
  { name: "Yahoo Finance", logo: "/sites/vyapar/images/vyh-ic-yahoo-finance.webp" },
  { name: "India Today", logo: "/sites/vyapar/images/vyh-ic-india-today.webp" },
  { name: "Good Returns", logo: "/sites/vyapar/images/vyh-ic-good-returns.webp" },
  { name: "The Tribune", logo: "/sites/vyapar/images/vyh-ic-the-tribune.webp" },
  { name: "Business Standard", logo: "/sites/vyapar/images/vyh-ic-business-standards.webp" },
  { name: "Business Today", logo: "/sites/vyapar/images/vyh-ic-business-today.webp" },
];

export const INDUSTRIES = [
  {
    title: "Retailers",
    desc: "Manage daily sales by creating GST and Non-GST bills and track inventory with the best billing software built for all local shops and stores in India.",
    icon: "/sites/vyapar/images/vyh-ic-retailers-and-kirana-stores-icon.webp",
  },
  {
    title: "Wholesalers & Distributors",
    desc: "Manage bulk orders, inventory, payments, and deliveries with ease while keeping your business operations organized and under control.",
    icon: "/sites/vyapar/images/vyh-ic-wholesalers-and-distributors-icon.webp",
  },
  {
    title: "Manufacturers",
    desc: "Streamline production, monitor raw material consumption, and maintain better control over inventory and costs all from a single application for small and medium manufacturers.",
    icon: "/sites/vyapar/images/vyh-ic-manufacturers-icons.webp",
  },
];

export const WHO_CAN_USE = [
  {
    title: "Grocery Store",
    desc: "With Vyapar grocery billing software, manage daily sales, fast billing, and track stocks designed for kirana stores.",
    icon: "/sites/vyapar/images/vyh-ic-grocery-store.webp",
  },
  {
    title: "Supermarket",
    desc: "Handle high-volume billing, barcode scanning, and inventory easily using supermarket billing software built for fast checkout and stock control.",
    icon: "/sites/vyapar/images/vyh-ic-supermarket.webp",
  },
  {
    title: "Jewellery Store",
    desc: "Simplify gold and silver billing with accurate pricing, GST bills, and stock tracking using jewellery software by Vyapar.",
    icon: "/sites/vyapar/images/vyh-ic-jewellery-store.webp",
  },
  {
    title: "Cloth Shop",
    desc: "Manage size, colour, and variant billing with ease using garment billing software for clothing stores and boutiques.",
    icon: "/sites/vyapar/images/vyh-ic-cloth-shop.webp",
  },
  {
    title: "Electric & Electronics",
    desc: "Track products, warranties, and GST billing efficiently in your electric and appliance shops using Vyapar billing software for electrical shops and appliance shops.",
    icon: "/sites/vyapar/images/vyh-ic-electric-and-electronics.webp",
  },
  {
    title: "Restaurant",
    desc: "Speed up order billing, manage menu items, and track sales using restaurant billing software built for food businesses.",
    icon: "/sites/vyapar/images/vyh-ic-restaurant.webp",
  },
  {
    title: "Pharmacy",
    desc: "Manage medicine billing, expiry dates, and GST reports with pharmacy software designed for chemists and medical stores.",
    icon: "/sites/vyapar/images/vyh-ic-pharmacy.webp",
  },
  {
    title: "Hospitals",
    desc: "Handle patient billing, service charges, and reports efficiently with hospital billing software for clinics and healthcare centers.",
    icon: "/sites/vyapar/images/vyh-ic-hospitals.webp",
  },
  {
    title: "Hotel",
    desc: "Manage room billing, customer records, and payments easily using hotel management software designed for hospitality businesses.",
    icon: "/sites/vyapar/images/vyh-ic-hotel.webp",
  },
  {
    title: "Salon & Spa",
    desc: "Track services, appointments, and billing with a salon billing software tailored for beauty, spa, and wellness businesses.",
    icon: "/sites/vyapar/images/vyh-ic-salon-and-spa.webp",
  },
  {
    title: "Transportation",
    desc: "Manage trip billing, expenses, and payments using transport billing software built for transportation businesses.",
    icon: "/sites/vyapar/images/vyh-ic-transportation.webp",
  },
  {
    title: "Mobile Shop",
    desc: "Create professional bills, track payments, and manage stocks easily with simple mobile shop billing software for freelancers and consultants.",
    icon: "/sites/vyapar/images/Mobile-Shop-Business.webp",
  },
];

export const FAQS = [
  {
    q: "What is billing software?",
    a: "Billing software like Vyapar is a digital tool that helps businesses create bills and invoices, track payments, manage inventory, calculate taxes, and automate daily billing and accounting operations from one platform. It simplifies GST and non-GST billing for businesses.",
  },
  {
    q: "What is GST billing software?",
    a: "GST billing software like Vyapar helps businesses create GST compliant invoices, calculate taxes automatically, track payments, and manage billing operations efficiently while simplifying GST compliance and accounting.",
  },
  {
    q: "Who can use Vyapar billing software?",
    a: "Vyapar billing software is designed for small business owners and growing businesses that need a simple way to create invoices, manage accounts, track inventory and payments, and monitor business performance. It helps businesses manage their everyday operations from one place.",
  },
  {
    q: "What are the benefits of using Vyapar billing software?",
    a: "Using Vyapar billing software helps businesses create invoices faster, manage GST billing, payment tracking, inventory tracking, reduce manual errors, and improve cash flow. It also helps businesses save time, manage customers better, and increase sales with efficient billing and accounting management.",
  },
  {
    q: "Is Vyapar billing software easy to use?",
    a: "Yes, Vyapar billing software is easy to use and helps businesses manage GST billing, invoices, inventory, and accounting with a simple interface designed for business owners and small businesses.",
  },
  {
    q: "Why choose Vyapar for your business billing process?",
    a: "Vyapar app offers user friendly GST-compliant billing process with inventory management, automated payment reminders, multi-device access on Android, iOS, Windows, Mac, and along with offline and cloud support.",
  },
  {
    q: "Can I securely manage my billing and business data with Vyapar?",
    a: "Yes, Vyapar helps businesses securely manage billing, accounting, inventory, and customer data on cloud with reliable backup, secure access controls, and safe business management features for uninterrupted operations.",
  },
  {
    q: "Can Vyapar billing software manage inventory and payments together?",
    a: "Yes, Vyapar billing software helps businesses manage inventory and payments together by tracking stock levels, automated low stock alerts, recording payment status, monitoring dues, and sending automated payment reminders while managing billing and accounting operations from one platform.",
  },
  {
    q: "Is Vyapar a free billing software?",
    a: "Yes, Vyapar is a free billing software for mobile users, which offers a lifetime free plan with basic features. It also offers a free trial version for desktop users.",
  },
  {
    q: "Does this billing software work on Android and iOS?",
    a: "Yes, Vyapar billing software supports Android, iOS, Windows, and Mac with a cloud sync feature, allowing businesses to manage GST billing, invoicing, inventory, payments, barcode generation and accounting seamlessly from mobile devices.",
  },
  {
    q: "Is Vyapar billing software suitable for small businesses?",
    a: "Vyapar billing software is designed for small businesses in India to simplify GST billing, invoicing, inventory management, payment tracking, generating barcodes, e-way bills, and accounting with an easy-to-use and affordable solution for business owners.",
  },
  {
    q: "Can I create and share GST bills with customers using Vyapar?",
    a: "Yes, Vyapar gst billing software lets you create GST-compliant bill in seconds with auto tax calculation. You can easily share them via WhatsApp, SMS, or PDF. It helps you bill faster, reduce errors, and get paid quickly.",
  },
  {
    q: "Can I track bill payments and dues in Vyapar?",
    a: "Yes, Vyapar helps you track all bill payments, including multi-currency transactions, and pending dues in real time. You can see who has paid, who owes you, and send automated reminders easily. It keeps your cash flow clear and helps you collect all the payments faster without any confusion.",
  },
  {
    q: "How do I get started with free billing on Vyapar?",
    a: "Get started by downloading Vyapar from the Play Store, App Store, or the official website. Install the app on your device and start billing instantly. No credit card or setup fees required—just sign up and begin free billing for your business in seconds.",
  },
  {
    q: "How does this billing software simplify GST compliance?",
    a: "Vyapar GST billing software simplifies GST compliance by auto-calculating GST on every bill or invoice, auto applying correct tax rates, and generating GST-ready reports. No accounting expertise is required. It reduces manual errors, saves time, and keeps you compliant easily.",
  },
  {
    q: "Can I use this billing software both offline and online?",
    a: "Yes, Vyapar is a cloud billing software that works both offline and online. You can create bills without internet, and data is saved locally and syncs to Vyapar servers when online. This ensures uninterrupted billing, no data loss, and smooth operations for small businesses anytime.",
  },
  {
    q: "Which billing software is best for small businesses?",
    a: "Vyapar is one of the best billing software for small businesses in India. It offers GST billing, invoicing, inventory, payments, and reports in one app. Easy, affordable, and built for SMEs to save time and manage billing efficiently.",
  },
  {
    q: "Is Vyapar the Best Billing App for MSMEs?",
    a: "Vyapar cloud billing app is one of the best for MSMEs in India. It offers ready-to-use billing templates to create GST bills quickly, track payments, manage inventory, and share invoices instantly. It is built for small businesses to save time, reduce effort, and grow faster.",
  },
  {
    q: "Does Vyapar support multiple payment options?",
    a: "Yes, Vyapar billing software for small businesses supports multiple payment options including UPI, cash, bank transfer, and cards. You can record payments against invoices, track dues in real time, and simplify collections – helping small businesses get paid faster without any delay.",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Our Products",
    links: [
      { label: "Vyapar App", href: "https://vyaparapp.in/" },
      { label: "Vyapar TaxOne", href: "https://taxone.vyapar.com/" },
      { label: "Vyapar Table", href: "https://vyapartable.com/" },
      { label: "Vyapar Flyy", href: "https://vyaparflyy.com/" },
      { label: "NeoDove (Telecalling CRM)", href: "https://neodove.com/" },
      { label: "Vyapar Thermal Printer", href: "https://vyaparapp.in/hardware/thermal-printer" },
    ],
  },
  {
    title: "Vyapar Softwares",
    links: [
      { label: "Billing Software", href: "https://vyaparapp.in/" },
      { label: "Accounting Software", href: "https://vyaparapp.in/free/small-business-accounting-software" },
      { label: "Inventory Software", href: "https://vyaparapp.in/free/inventory-management-software" },
      { label: "Invoicing Software", href: "https://vyaparapp.in/free/invoicing-software" },
      { label: "POS Billing Software", href: "https://vyaparapp.in/free/pos-billing-software" },
      { label: "Business Management Software", href: "https://vyaparapp.in/business-management-software" },
      { label: "More Business Softwares", href: "https://vyaparapp.in/sitemap" },
    ],
  },
  {
    title: "Industry Solutions",
    links: [
      { label: "Retail", href: "https://vyaparapp.in/free/billing-software-for-retail-shop" },
      { label: "Distributor", href: "https://vyaparapp.in/free/billing-software-for-retail-shop/distributors" },
      { label: "Grocery", href: "https://vyaparapp.in/free/billing-software-for-retail-shop/grocery-store" },
      { label: "Jewellery", href: "https://vyaparapp.in/free/billing-software-for-retail-shop/jewellery-shop" },
      { label: "Pharmacy", href: "https://vyaparapp.in/free/billing-software-for-retail-shop/pharmacy" },
      { label: "Restaurant", href: "https://vyaparapp.in/free/restaurant-billing-software" },
      { label: "Clothing/Apparel", href: "https://vyaparapp.in/free/billing-software-for-retail-shop/cloth-shop" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "https://vyaparapp.in/blog/" },
      { label: "Videos", href: "https://vyaparapp.in/videos" },
      { label: "Usecases", href: "https://vyaparapp.in/use-cases" },
      { label: "Guides", href: "https://vyaparapp.in/guides" },
      { label: "Customer Success Stories", href: "https://vyaparapp.in/success-stories" },
      { label: "MSME Schemes", href: "https://vyaparapp.in/msme-schemes" },
    ],
  },
];

export const FOOTER_TOOLS = [
  { label: "GST Calculator", href: "https://vyaparapp.in/tools/gst-calculator", icon: "/sites/vyapar/images/calculator.webp" },
  { label: "Invoice Generator", href: "https://vyaparapp.in/invoice-generator", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Quotation Maker", href: "https://vyaparapp.in/tools/free-online-quotation-maker", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Proforma Invoice Generator", href: "https://vyaparapp.in/tools/free-online-proforma-invoice-generator", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Purchase Order Generator", href: "https://vyaparapp.in/tools/free-online-purchase-order-generator", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Receipt Maker", href: "https://vyaparapp.in/tools/free-online-receipt-maker", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "QR Code Generator", href: "https://vyaparapp.in/tools/ns/free-online-qr-code-generator", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Online Barcode Generator", href: "https://vyaparapp.in/tools/ns/free-online-barcode-generator", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "QR code scanner from Image", href: "https://vyaparapp.in/tools/ns/free-online-qr-code-scanner-from-image", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Online Barcode Scanner", href: "https://vyaparapp.in/tools/ns/barcode-scanner-online-camera", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Logo Maker", href: "https://vyaparapp.in/tools/ns/free-online-logo-maker", icon: "/sites/vyapar/images/invoice.webp" },
];

export const FOOTER_FORMATS = [
  { label: "Invoice Formats", href: "https://vyaparapp.in/invoice-formats" },
  { label: "Quotation Format", href: "https://vyaparapp.in/quotation-formats" },
  { label: "Balance Sheet Formats", href: "https://vyaparapp.in/balance-sheet-formats" },
  { label: "BillBook Formats", href: "https://vyaparapp.in/bill-book-format" },
  { label: "Receipt Formats", href: "https://vyaparapp.in/receipt-format" },
  { label: "Credit Note Formats", href: "https://vyaparapp.in/credit-note-format" },
  { label: "Debit Note Formats", href: "https://vyaparapp.in/debit-note-format" },
  { label: "Sales Report Format", href: "https://vyaparapp.in/sales-report-format" },
  { label: "Estimate Format", href: "https://vyaparapp.in/estimate-format" },
  { label: "Delivery Challan Format", href: "https://vyaparapp.in/delivery-challan-format" },
];
