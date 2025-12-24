
export enum WritingTone {
  FORMAL = 'Formal',
  PASTORAL = 'Pastoral/Religioso',
  DIDACTIC = 'Didático',
  INSPIRING = 'Inspirador',
  ACADEMIC = 'Acadêmico',
  NARRATIVE = 'Narrativo/Ficção',
  POETIC = 'Poético'
}

export enum BookFormat {
  EBOOK = 'E-book Digital',
  PHYSICAL = 'Livro Físico'
}

export enum ProjectType {
  NEW = 'Novo Livro',
  FILE_CORRECTION = 'Corrigir e Diagramar (PDF/Word)'
}

export interface BookConfig {
  title: string;
  subtitle: string;
  author: string;
  theme: string;
  audience: string;
  tone: WritingTone;
  format: BookFormat;
  projectType: ProjectType;
  chaptersCount: number;
  targetPages: number;
  language: string;
  sourceFile?: File;
}

export interface Chapter {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
}

export interface BookCover {
  frontUrl: string;
  backText: string;
  spineWidth: string; // "6mm"
}

export interface Book {
  id: string;
  config: BookConfig;
  chapters: Chapter[];
  cover?: BookCover;
  createdAt: number;
}

export interface BookDraft {
  config: BookConfig;
  outline: string[];
  coverOptions: BookCover[];
}
