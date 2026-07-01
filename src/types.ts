export interface Kanji {
  id: number;
  kanji: string;
  meanings: string[];
  kunyomi: string[];
  onyomi: string[];
  jlpt: "N5" | "N4" | "N3" | "N2" | "N1";
}