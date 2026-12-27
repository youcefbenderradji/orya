import type { Language } from './content';

export const siteBase: string = import.meta.env.VITE_ORYA_BASE_PATH;

export const pages = ['accueil', 'collection', 'univers', 'contact', 'plan'] as const;
export type Page = typeof pages[number];

export const metadata: Record<Page, readonly [readonly [string, string], readonly [string, string]]> = {
  accueil: [['ORYA — Brumes parfumées 45 ml', 'Découvrez les six brumes parfumées ORYA et explorez la collection à travers chaque fragrance.'], ['ORYA — رذاذ معطّر للجسم 45 مل', 'اكتشف عطور ORYA الستة واستكشف مجموعة رذاذ الجسم بحجم 45 مل.']],
  collection: [['La Collection ORYA — Six brumes parfumées', 'Explorez Sun Kiss, Sweet Vanilla, Arabian Night, Scarlet Fruits, Powder Veil et Hanami Bloom. Brumes ORYA 45 ml.'], ['مجموعة ORYA — ستة عطور للجسم', 'استكشف عطور ORYA الستة بحجم 45 مل، واختر عطرك للطلب عبر واتساب.']],
  univers: [['Notre Univers — ORYA', 'Entrez dans l’univers ORYA et découvrez les flacons de 45 ml et leurs coffrets.'], ['عالم ORYA — العطور والعلب', 'اكتشف عالم ORYA وتصميم الزجاجات بحجم 45 مل وعلبها.']],
  contact: [['Contact et commande WhatsApp — ORYA', 'Contactez EURL LABO ORYA COMPANY et commandez une brume ORYA par WhatsApp.'], ['تواصل مع ORYA والطلب عبر واتساب', 'تواصل مع شركة EURL LABO ORYA COMPANY للاستفسار أو طلب عطر ORYA عبر واتساب.']],
  plan: [['Plan du site — ORYA', 'Retrouvez les pages de la collection, de l’univers ORYA et du contact.'], ['خريطة موقع ORYA', 'تصفّح صفحات المجموعة وعالم ORYA والتواصل معنا.']],
};

export function pagePath(page: Page, lang: Language) {
  return `${siteBase}${lang ? 'ar/' : ''}${page === 'accueil' ? '' : page + '/'}`;
}

export function currentRoute(pathname: string) {
  const path = pathname.startsWith(siteBase) ? pathname.slice(siteBase.length) : pathname;
  const [first, second] = path.split('/').filter(Boolean);
  const lang: Language = first === 'ar' ? 1 : 0;
  const slug = lang ? second : first;
  const page = pages.find((item) => item === slug) ?? 'accueil';
  return { page, lang };
}
