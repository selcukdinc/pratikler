// Tonal Armoni derslerinin etkileşimli şekilleri: Gorsel.etkilesim adı -> bileşen
import type { ComponentType } from "react";
import type { Gorsel } from "../../../../src/gorseller/tip";
import { DinlenirPorte } from "./DinlenirPorte";

export const ETKILESIMLER: Record<string, ComponentType<{ g: Gorsel }>> = {
  dinlenirPorte: DinlenirPorte,
};
