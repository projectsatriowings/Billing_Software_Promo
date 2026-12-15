import {
  Award,
  Building2,
  Calculator,
  Clock,
  CreditCard,
  Database,
  FileSpreadsheet,
  FileText,
  Hash,
  Layers,
  MessageSquare,
  Monitor,
  MonitorSmartphone,
  Percent,
  Printer,
  Receipt,
  RefreshCw,
  ScanBarcode,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Tag,
  TrendingUp,
  Truck,
  Users,
  UtensilsCrossed,
  Wallet,
  Wrench,
} from "lucide-react";

const ICON_MAP = {
  award: Award,
  barcode: ScanBarcode,
  building: Building2,
  calculator: Calculator,
  cart: ShoppingCart,
  clock: Clock,
  "credit-card": CreditCard,
  database: Database,
  "file-spreadsheet": FileSpreadsheet,
  "file-text": FileText,
  hash: Hash,
  layers: Layers,
  message: MessageSquare,
  monitor: Monitor,
  "monitor-smartphone": MonitorSmartphone,
  percent: Percent,
  printer: Printer,
  receipt: Receipt,
  refresh: RefreshCw,
  shield: ShieldCheck,
  shirt: Shirt,
  "shopping-bag": ShoppingBag,
  smartphone: Smartphone,
  sparkles: Sparkles,
  store: Store,
  tag: Tag,
  trending: TrendingUp,
  truck: Truck,
  users: Users,
  utensils: UtensilsCrossed,
  wallet: Wallet,
  wrench: Wrench,
} as const;

export type ThemedIconName = keyof typeof ICON_MAP;

interface ThemedIconProps {
  name: string;
  className?: string;
}

export function ThemedIcon({ name, className = "w-5 h-5" }: ThemedIconProps) {
  const IconComponent = ICON_MAP[name as ThemedIconName] ?? Receipt;
  return <IconComponent className={className} aria-hidden="true" />;
}
