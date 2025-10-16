
import React from 'react';
import { ReportedItem, ItemCategory } from '../types';
import ChatBubbleIcon from './icons/ChatBubbleIcon';
import TagIcon from './icons/TagIcon';
import MapPinIcon from './icons/MapPinIcon';

interface ItemCardProps {
  item: ReportedItem;
  onViewDetails: (item: ReportedItem) => void;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onViewDetails }) => {
  const timeSince = (date: Date): string => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return `hace ${Math.floor(interval)} años`;
    interval = seconds / 2592000;
    if (interval > 1) return `hace ${Math.floor(interval)} meses`;
    interval = seconds / 86400;
    if (interval > 1) return `hace ${Math.floor(interval)} días`;
    interval = seconds / 3600;
    if (interval > 1) return `hace ${Math.floor(interval)} horas`;
    interval = seconds / 60;
    if (interval > 1) return `hace ${Math.floor(interval)} minutos`;
    return `hace ${Math.floor(seconds)} segundos`;
  };

  const statusColor = item.status === 'lost' ? 'border-red-500' : 'border-green-500';
  const statusBgColor = item.status === 'lost' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700';
  const statusText = item.status === 'lost' ? 'PERDIDO' : 'ENCONTRADO';

  return (
    <div 
      className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-2xl border-l-4 ${statusColor} cursor-pointer flex flex-col`}
      onClick={() => onViewDetails(item)}
    >
      {item.imageUrl ? (
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          className="w-full h-48 object-cover" 
          onError={(e) => (e.currentTarget.src = 'https://picsum.photos/400/300?grayscale')}
        />
      ) : (
        <div className="w-full h-48 bg-neutral-200 flex items-center justify-center">
          <span className="text-neutral-500">Sin imagen</span>
        </div>
      )}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-semibold text-neutral-800 leading-tight">{item.name}</h3>
            <span className={`px-2 py-1 text-xs font-bold rounded-full ${statusBgColor}`}>{statusText}</span>
        </div>
        <p className="text-sm text-neutral-600 mb-3 line-clamp-2 flex-grow">{item.description}</p>
        
        <div className="text-xs text-neutral-500 space-y-1 mb-3">
          <div className="flex items-center">
            <TagIcon className="w-4 h-4 mr-1.5 text-primary" />
            Categoría: <span className="font-medium ml-1">{item.category}</span>
          </div>
          <div className="flex items-center">
            <MapPinIcon className="w-4 h-4 mr-1.5 text-primary" />
            Ubicación: <span className="font-medium ml-1">{item.location}</span>
          </div>
        </div>
        
        <div className="mt-auto pt-3 border-t border-neutral-200">
            <div className="flex justify-between items-center text-xs text-neutral-500">
                <span>Reportado por: <span className="font-medium">{item.reporterName}</span></span>
                <span>{timeSince(item.reportedAt)}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
