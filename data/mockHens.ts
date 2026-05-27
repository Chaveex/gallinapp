import { Hen, CoopElement } from '../types';
import { COLORS } from '../constants/tokens';

export const BREEDS = [
  'Marans', 'Sussex', 'Wyandotte', 'Leghorn', 'Araucana',
  'Orpington', 'Rhode Island', 'Plymouth Rock', 'Brahma', 'Silkie',
];

export const HEN_AGES = ['< 6 mois', '6-12 mois', '1-2 ans', '2+ ans'] as const;

// 6 poules de démo distribuées sur le terrain (positions en %)
export const MOCK_HENS: Hen[] = [
  {
    id: 'hen-1',
    name: 'Brigitte',
    breed: 'Marans',
    color: '#222222',
    crest: 'mohawk',
    beak: COLORS.yellow,
    pattern: null,
    accent: COLORS.pink,
    age: '2+ ans',
    eggs: 184,
    status: 'a pondu',
    position: { x: 25, y: 30 },
    journalEntries: [
      { id: 'je-1', date: '2026-05-27', text: 'A pondu un bel œuf brun', tag: 'ponte', henId: 'hen-1' },
      { id: 'je-2', date: '2026-05-25', text: 'En forme, mange bien', tag: 'santé', henId: 'hen-1' },
    ],
    addedAt: '2024-01-15',
  },
  {
    id: 'hen-2',
    name: 'Suzanne',
    breed: 'Sussex',
    color: '#ffffff',
    crest: 'simple',
    beak: COLORS.yellow,
    pattern: null,
    accent: COLORS.pink,
    age: '1-2 ans',
    eggs: 92,
    status: 'au repos',
    position: { x: 65, y: 25 },
    journalEntries: [
      { id: 'je-3', date: '2026-05-26', text: 'Journée tranquille', tag: 'humeur', henId: 'hen-2' },
    ],
    addedAt: '2024-06-10',
  },
  {
    id: 'hen-3',
    name: 'Roberte',
    breed: 'Wyandotte',
    color: '#fff37a',
    crest: 'pompon',
    beak: COLORS.yellow,
    pattern: 'dots',
    accent: COLORS.purple,
    age: '2+ ans',
    eggs: 56,
    status: 'vermifuge',
    position: { x: 40, y: 65 },
    journalEntries: [
      { id: 'je-4', date: '2026-05-20', text: 'Traitement vermifuge démarré', tag: 'santé', henId: 'hen-3' },
    ],
    addedAt: '2023-09-05',
  },
  {
    id: 'hen-4',
    name: 'Ginette',
    breed: 'Leghorn',
    color: '#ffffff',
    crest: 'simple',
    beak: COLORS.yellow,
    pattern: 'stripes',
    accent: COLORS.pink,
    age: '1-2 ans',
    eggs: 121,
    status: 'a pondu',
    position: { x: 75, y: 60 },
    journalEntries: [
      { id: 'je-5', date: '2026-05-27', text: 'Record : 3 œufs cette semaine', tag: 'ponte', henId: 'hen-4' },
    ],
    addedAt: '2024-03-22',
  },
  {
    id: 'hen-5',
    name: 'Huguette',
    breed: 'Araucana',
    color: '#b8b09a',
    crest: 'mohawk',
    beak: COLORS.yellow,
    pattern: null,
    accent: COLORS.teal,
    age: '6-12 mois',
    eggs: 67,
    status: 'au repos',
    position: { x: 20, y: 70 },
    journalEntries: [],
    addedAt: '2025-07-01',
  },
  {
    id: 'hen-6',
    name: 'Yvette',
    breed: 'Marans',
    color: '#222222',
    crest: 'simple',
    beak: COLORS.yellow,
    pattern: 'dots',
    accent: COLORS.pink,
    age: '2+ ans',
    eggs: 145,
    status: 'a pondu',
    position: { x: 55, y: 42 },
    journalEntries: [
      { id: 'je-6', date: '2026-05-27', text: 'Toujours aussi vaillante', tag: 'humeur', henId: 'hen-6' },
    ],
    addedAt: '2023-11-18',
  },
];

export const MOCK_COOP_ELEMENTS: CoopElement[] = [
  { id: 'coop-1', type: 'cabane',    position: { x: 50, y: 20 }, placed: true },
  { id: 'coop-2', type: 'nid',       position: { x: 80, y: 45 }, placed: true },
  { id: 'coop-3', type: 'perchoir',  position: { x: 50, y: 80 }, placed: true },
  { id: 'coop-4', type: 'mangeoire', position: { x: 20, y: 50 }, placed: false },
  { id: 'coop-5', type: 'abreuvoir', position: { x: 80, y: 75 }, placed: false },
];
