
import React from 'react';
import { ReportedItem } from '../types';
import ItemCard from './ItemCard';

interface ItemListProps {
  items: ReportedItem[];
  onViewDetails: (item: ReportedItem) => void;
}

const ItemList: React.FC<ItemListProps> = ({ items, onViewDetails }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-10">
        <img src="https://picsum.photos/seed/empty/300/200" alt="No items found" className="mx-auto mb-4 rounded-lg opacity-75" />
        <p className="text-xl text-neutral-600">No se encontraron objetos que coincidan con tu búsqueda.</p>
        <p className="text-neutral-500">Intenta ajustar los filtros o reporta un nuevo objeto.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map(item => (
        <ItemCard key={item.id} item={item} onViewDetails={onViewDetails} />
      ))}
    </div>
  );
};

export default ItemList;
