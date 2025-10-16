
import { ItemCategory } from './types';

export const APP_TITLE = "LOST";
export const APP_SUBTITLE = "Objetos Perdidos y Encontrados";

export const CATEGORIES_OPTIONS: { value: ItemCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Todas las Categorías' },
  ...Object.values(ItemCategory).map(category => ({ value: category, label: category })),
];

export const STATUS_OPTIONS: { value: 'all' | 'lost' | 'found'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'lost', label: 'Perdidos' },
  { value: 'found', label: 'Encontrados' },
];

export const INITIAL_ITEMS_COUNT = 5; // For dummy data
