import { AirVent, BrickWall, Hammer, HardHat, PaintRoller, SprayCan, Truck, WashingMachine, Wrench, Zap, type LucideIcon } from "lucide-react";
import type { TradeId } from "@/content/trades";

const icons: Record<TradeId, LucideIcon> = {
  plumbing: Wrench,
  electrical: Zap,
  masonry: BrickWall,
  painting: PaintRoller,
  cleaning: SprayCan,
  carpentry: Hammer,
  general_labour: HardHat,
  appliance: WashingMachine,
  ac: AirVent,
  shifting: Truck,
};

export function TradeIcon({ trade, size }: { trade: TradeId; size?: number }) {
  const Icon = icons[trade];
  return <Icon size={size} aria-hidden="true" />;
}
