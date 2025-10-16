
import React from 'react';
import Modal from './Modal';
import { ReportedItem } from '../types';
import ChatBubbleIcon from './icons/ChatBubbleIcon';
import TagIcon from './icons/TagIcon';
import MapPinIcon from './icons/MapPinIcon';


interface ItemDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ReportedItem | null;
  onStartChat: (item: ReportedItem) => void;
}

const ItemDetailModal: React.FC<ItemDetailModalProps> = ({ isOpen, onClose, item, onStartChat }) => {
  if (!item) return null;

  const statusColor = item.status === 'lost' ? 'text-red-600' : 'text-green-600';
  const statusText = item.status === 'lost' ? 'Reportado como PERDIDO' : 'Reportado como ENCONTRADO';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={item.name} size="lg">
      <div className="space-y-4">
        {item.imageUrl ? (
          <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="w-full h-64 object-contain rounded-lg border bg-neutral-100"
            onError={(e) => (e.currentTarget.src = 'https://picsum.photos/400/300?grayscale')}
          />
        ) : (
           <div className="w-full h-64 bg-neutral-200 flex items-center justify-center rounded-lg">
            <span className="text-neutral-500">Sin imagen disponible</span>
          </div>
        )}

        <p className={`text-sm font-semibold ${statusColor}`}>{statusText}</p>
        
        <div>
          <h4 className="font-semibold text-neutral-700">Descripción:</h4>
          <p className="text-neutral-600 whitespace-pre-wrap">{item.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
                <h4 className="font-semibold text-neutral-700 flex items-center"><TagIcon className="w-4 h-4 mr-1 text-primary"/>Categoría:</h4>
                <p className="text-neutral-600">{item.category}</p>
            </div>
            <div>
                <h4 className="font-semibold text-neutral-700 flex items-center"><MapPinIcon className="w-4 h-4 mr-1 text-primary"/>Ubicación:</h4>
                <p className="text-neutral-600">{item.location}</p>
            </div>
            <div>
                <h4 className="font-semibold text-neutral-700">Reportado por:</h4>
                <p className="text-neutral-600">{item.reporterName}</p>
            </div>
            <div>
                <h4 className="font-semibold text-neutral-700">Fecha de Reporte:</h4>
                <p className="text-neutral-600">{new Date(item.reportedAt).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => onStartChat(item)}
            className="bg-secondary hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg shadow flex items-center transition-colors"
          >
            <ChatBubbleIcon className="w-5 h-5 mr-2" />
            Contactar sobre este objeto
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ItemDetailModal;
