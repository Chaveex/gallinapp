// GallinApp — Types

export type CrestType = 'simple' | 'mohawk' | 'pompon' | 'tuft';
export type PatternType = 'dots' | 'stripes' | null;
export type HenStatus = 'a pondu' | 'au repos' | 'vermifuge' | 'malade';
export type HenAge = '< 6 mois' | '6-12 mois' | '1-2 ans' | '2+ ans';
export type JournalTag = 'ponte' | 'santé' | 'humeur' | 'autre';
export type CoopElementType = 'cabane' | 'nid' | 'perchoir' | 'mangeoire' | 'abreuvoir';
export type ThemeType = 'memphis' | 'sketchy';
export type ReminderType = 'food' | 'water' | 'clean' | 'wormer' | 'health';

export interface Position {
  x: number;  // 0–100 (% du terrain)
  y: number;
}

export interface JournalEntry {
  id: string;
  date: string;  // ISO
  text: string;
  tag: JournalTag;
  henId?: string;
}

export interface Hen {
  id: string;
  name: string;
  breed: string;
  color: string;        // hex
  crest: CrestType;
  beak: string;         // hex, défaut yellow
  pattern: PatternType;
  accent: string;       // hex, défaut pink
  age: HenAge;
  eggs: number;
  status: HenStatus;
  position: Position;
  journalEntries: JournalEntry[];
  addedAt: string;      // ISO
}

export interface CoopElement {
  id: string;
  type: CoopElementType;
  position: Position;
  placed: boolean;
}

export interface Reminder {
  id: string;
  type: ReminderType;
  label: string;
  dueDate: string;  // ISO
  done: boolean;
  henId?: string;
}
