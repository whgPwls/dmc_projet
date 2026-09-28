import {
  Gamepad2,
  House,
  Laptop,
  Plane,
  ShoppingBag,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/data/categories";

const iconMap: Record<IconKey, LucideIcon> = {
  travel: Plane,
  spend: Wallet,
  living: House,
  electronics: Laptop,
  hobby: Gamepad2,
  shopping: ShoppingBag,
};

export function CategoryIcon({
  name,
  className,
  size = 20,
}: {
  name: IconKey;
  className?: string;
  size?: number;
}) {
  const Icon = iconMap[name];
  return <Icon aria-hidden size={size} strokeWidth={1.75} className={className} />;
}
