import {
  BookOpen,
  Boxes,
  Camera,
  Clapperboard,
  Laptop,
  type LucideIcon,
  Package,
  Shirt,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";

const art: Record<string, { Icon: LucideIcon; tone: string }> = {
  "shopify-dropshipping": {
    Icon: ShoppingBag,
    tone: "from-primary to-primary/55",
  },
  "print-on-demand": { Icon: Shirt, tone: "from-primary/85 to-reward/70" },
  "amazon-fba": { Icon: Boxes, tone: "from-reward to-reward/55" },
  "amazon-fbm": { Icon: Package, tone: "from-reward/90 to-primary/60" },
  "amazon-kdp": { Icon: BookOpen, tone: "from-success to-success/55" },
  "digital-products-ai": {
    Icon: Sparkles,
    tone: "from-success/90 to-primary/60",
  },
  "faceless-youtube": {
    Icon: Clapperboard,
    tone: "from-mistake-ink/80 to-reward/60",
  },
  freelancing: { Icon: Laptop, tone: "from-primary/90 to-success/60" },
  "ugc-creator": { Icon: Camera, tone: "from-reward/90 to-mistake-ink/60" },
};

/**
 * A simple picture for each route: its own icon on a soft gradient. A
 * placeholder until the brand has real illustrations.
 */
export function RouteArt({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const { Icon, tone } = art[slug] ?? {
    Icon: Sparkles,
    tone: "from-primary to-primary/55",
  };
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br",
        tone,
        className,
      )}
    >
      <span className="absolute -top-6 -right-6 size-24 rounded-full bg-white/15" />
      <span className="absolute -bottom-8 -left-4 size-20 rounded-full bg-white/10" />
      <Icon
        className="relative size-10 text-white drop-shadow-sm"
        strokeWidth={1.75}
      />
    </div>
  );
}
