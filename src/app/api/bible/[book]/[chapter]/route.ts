import { NextResponse } from "next/server";

const bookMap: Record<string, string> = {
  genesis: "genesis",
  exodo: "exodus",
  levitico: "leviticus",
  numeros: "numbers",
  deuteronomio: "deuteronomy",

  josue: "joshua",
  juizes: "judges",
  rute: "ruth",

  "1samuel": "1 samuel",
  "2samuel": "2 samuel",

  "1reis": "1 kings",
  "2reis": "2 kings",

  "1cronicas": "1 chronicles",
  "2cronicas": "2 chronicles",

  esdras: "ezra",
  neemias: "nehemiah",
  ester: "esther",
  jo: "job",
  salmos: "psalms",
  proverbios: "proverbs",
  eclesiastes: "ecclesiastes",
  canticos: "song of solomon",

  isaias: "isaiah",
  jeremias: "jeremiah",
  lamentacoes: "lamentations",
  ezequiel: "ezekiel",
  daniel: "daniel",
  oseias: "hosea",
  joel: "joel",
  amos: "amos",
  obadias: "obadiah",
  jonas: "jonah",
  miqueias: "micah",
  naum: "nahum",
  habacuque: "habakkuk",
  sofonias: "zephaniah",
  ageu: "haggai",
  zacarias: "zechariah",
  malaquias: "malachi",

  // Novo Testamento
  mateus: "matthew",
  marcos: "mark",
  lucas: "luke",
  joao: "john",

  atos: "acts",
  romanos: "romans",

  "1corintios": "1 corinthians",
  "2corintios": "2 corinthians",

  galatas: "galatians",
  efesios: "ephesians",
  filipenses: "philippians",
  colossenses: "colossians",

  "1tessalonicenses": "1 thessalonians",
  "2tessalonicenses": "2 thessalonians",

  "1timoteo": "1 timothy",
  "2timoteo": "2 timothy",

  tito: "titus",
  filemom: "philemon",

  hebreus: "hebrews",

  tiago: "james",

  "1pedro": "1 peter",
  "2pedro": "2 peter",

  "1joao": "1 john",
  "2joao": "2 john",
  "3joao": "3 john",

  judas: "jude",

  apocalipse: "revelation",
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ book: string; chapter: string }> } // Defina como Promise
) {
  const { book, chapter } = await params;

  // 1. Tratamento do nome do livro
  const key = book.toLowerCase().trim();
  const englishBook = bookMap[key] || book;

  // 2. Requisição para a API externa (Almeida Corrigida Fiel ou similar)
  const url = `https://bible-api.com/${englishBook}+${chapter}?translation=almeida`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 86400 }, // Cache de 24 horas, já que a Bíblia não muda
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Capítulo não encontrado" },
        { status: 404 }
      );
    }

    const data = await response.json();

    // 3. Formata os dados para o padrão que seu componente espera
    const formattedData = {
      book: data.reference,
      chapter: chapter,
      verses: data.verses.map((v: any) => ({
        verse: v.verse,
        text: v.text,
      })),
    };

    return NextResponse.json(formattedData);
  } catch (e) {
    return NextResponse.json(
      { error: "Erro ao carregar texto bíblico" },
      { status: 500 }
    );
  }
}
