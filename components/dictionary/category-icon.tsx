import type { GlossaryCategory } from "@/lib/content/types";
import {
  Lightbulb,
  Lightning,
  Microscope,
  Ruler,
  type AppIcon,
} from "@/components/ui/icons";

/** The icon of each dictionary category: on its chip and on its cards. */
export const CATEGORY_ICON: Readonly<Record<GlossaryCategory, AppIcon>> = {
  concept: Lightbulb,
  phenomenon: Lightning,
  instrument: Microscope,
  unit: Ruler,
};
