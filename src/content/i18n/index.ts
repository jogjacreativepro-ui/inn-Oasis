import type { Lang } from "@/lib/i18n";
import { en, type Dict } from "./en";
import { id } from "./id";

export const dictionaries: Record<Lang, Dict> = { en, id };
export type { Dict };
