// src/constants/bible.ts ou adicione diretamente ao seu componente Home

/**
 * Mapeamento Completo da Bíblia (66 livros) para cálculo de progresso.
 * A chave é o nome do livro (em minúsculas, sem acento) e o valor é o total de capítulos.
 */
export const BIBLE_MAPPING: Record<string, number> = {
  // --- VELHO TESTAMENTO (929 capítulos) ---
  // Lei (Pentateuco): 5 livros
  genesis: 50,
  exodo: 40,
  levitico: 27,
  numeros: 36,
  deuteronomio: 34,

  // História: 12 livros
  josue: 24,
  juizes: 21,
  rute: 4,
  "1samuel": 31,
  "2samuel": 24,
  "1reis": 22,
  "2reis": 25,
  "1cronicas": 29,
  "2cronicas": 36,
  esdras: 10,
  neemias: 13,
  ester: 10,

  // Poesia e Sabedoria: 5 livros
  jo: 42,
  salmos: 150,
  proverbios: 31,
  eclesiastes: 12,
  canticos: 8, // Cantares de Salomão

  // Profetas Maiores: 5 livros
  isaias: 66,
  jeremias: 52,
  lamentacoes: 5,
  ezequiel: 48,
  daniel: 12,

  // Profetas Menores: 12 livros
  oseias: 14,
  joel: 3,
  amos: 9,
  obadias: 1,
  jonas: 4,
  miqueias: 7,
  naum: 3,
  habacuque: 3,
  sofonias: 3,
  ageu: 2,
  zacarias: 14,
  malaquias: 4,

  // --- NOVO TESTAMENTO (260 capítulos) ---
  // Evangelhos: 4 livros
  mateus: 28,
  marcos: 16,
  lucas: 24,
  joao: 21,

  // História da Igreja Primitiva: 1 livro
  atos: 28,

  // Cartas Paulinas: 13 livros
  romanos: 16,
  "1corintios": 16,
  "2corintios": 13,
  galatas: 6,
  efesios: 6,
  filipenses: 4,
  colossenses: 4,
  "1tessalonicenses": 5,
  "2tessalonicenses": 3,
  "1timoteo": 6,
  "2timoteo": 4,
  tito: 3,
  filemom: 1,

  // Cartas Gerais: 8 livros
  hebreus: 13,
  tiago: 5,
  "1pedro": 5,
  "2pedro": 3,
  "1joao": 5,
  "2joao": 1,
  "3joao": 1,
  judas: 1,

  // Profecia: 1 livro
  apocalipse: 22,
};

/**
 * Array de todos os livros da Bíblia na ordem canônica correta.
 */
export const BIBLE_BOOKS_ORDER = Object.keys(BIBLE_MAPPING);

/**
 * Total de capítulos na Bíblia completa.
 */
export const TOTAL_CHAPTERS = 1189;
