import { en, type Dict } from "./dict/en";
import { uk } from "./dict/uk";
import { ru } from "./dict/ru";
import { zh } from "./dict/zh";
import type { Lang } from "./config";

const dicts: Record<Lang, Dict> = { en, uk, ru, zh };

/** Server-side only: the full dictionary. Pass the parts a client component needs as props. */
export function getDict(lang: Lang): Dict {
  return dicts[lang];
}

export type { Dict };
