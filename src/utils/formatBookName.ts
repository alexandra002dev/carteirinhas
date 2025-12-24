import { BIBLE_BOOKS_PT } from "./livros";

export function formatBookName(code: string) {
  // tenta achar no array já pronto
  const found = BIBLE_BOOKS_PT.find((b) => b.code === code.toLowerCase());
  if (found) return found.name;

  // fallback inteligente:
  // "samuel1" → "1 Samuel"
  const match = code.match(/(\d)$/);
  let number = "";
  let name = code;

  if (match) {
    number = match[1];
    name = code.replace(/\d$/, "");
  }

  name = name.charAt(0).toUpperCase() + name.slice(1);

  return number ? `${number} ${name}` : name;
}
