export function slugify(text: string): string {
  return text
    .toLowerCase() // kichik harflarga o‘tkazish
    .trim() // boshida va oxiridagi bo‘sh joylarni olib tashlash
    .replace(/[\s\W-]+/g, "-") // bo‘sh joy va maxsus belgilarni `-` bilan almashtirish
    .replace(/^-+|-+$/g, ""); // bosh va oxirdagi `-` ni olib tashlash
}
