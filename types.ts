
export enum ItemCategory {
  BACKPACK = "Mochilas",
  WATCH = "Relojes",
  SCARF = "Bufandas",
  ELECTRONICS = "Electrónicos",
  BOOKS = "Libros",
  CLOTHING = "Ropa",
  KEYS = "Llaves",
  PENCIL_CASE = "Cartucheras",
  LUNCH_BOX = "Loncheras",
  SPORTS_EQUIPMENT = "Equipo Deportivo",
  OTHER = "Otros",
}

export type ItemStatus = 'lost' | 'found';

export interface ReportedItem {
  id: string;
  status: ItemStatus;
  name: string;
  description: string;
  category: ItemCategory;
  location: string;
  imageUrl?: string;
  reportedAt: Date;
  reporterName: string; // Simplified reporter identifier
}

export interface ChatMessage {
  id: string;
  itemId: string;
  sender: 'user' | 'reporter'; // 'user' is the current app user, 'reporter' is the one who posted the item
  text: string;
  timestamp: Date;
}

export interface FilterState {
  status: ItemStatus | 'all';
  category: ItemCategory | 'all';
}
