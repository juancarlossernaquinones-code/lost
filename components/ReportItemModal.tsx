
import React, { useState, useRef, useCallback } from 'react';
import Modal from './Modal';
import { ReportedItem, ItemCategory, ItemStatus } from '../types';
import CameraIcon from './icons/CameraIcon';
import { CATEGORIES_OPTIONS } from '../constants';

interface ReportItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReportItem: (item: Omit<ReportedItem, 'id' | 'reportedAt'>) => void;
}

const ReportItemModal: React.FC<ReportItemModalProps> = ({ isOpen, onClose, onReportItem }) => {
  const [status, setStatus] = useState<ItemStatus>('lost');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ItemCategory>(ItemCategory.OTHER);
  const [location, setLocation] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearForm = useCallback(() => {
    setStatus('lost');
    setName('');
    setDescription('');
    setCategory(ItemCategory.OTHER);
    setLocation('');
    setReporterName('');
    setImagePreview(null);
    setImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name || !description || !category || !location || !reporterName) {
      alert("Por favor, completa todos los campos obligatorios.");
      return;
    }
    onReportItem({
      status,
      name,
      description,
      category,
      location,
      reporterName,
      imageUrl: imagePreview || undefined, // Send base64 data URL
    });
    clearForm();
    onClose();
  };

  const handleCloseModal = () => {
    clearForm();
    onClose();
  }

  const categoryOptions = CATEGORIES_OPTIONS.filter(cat => cat.value !== 'all');


  return (
    <Modal isOpen={isOpen} onClose={handleCloseModal} title="Reportar Objeto" size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700">Estado</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ItemStatus)}
            className="mt-1 block w-full p-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          >
            <option value="lost">Perdido</option>
            <option value="found">Encontrado</option>
          </select>
        </div>
        
        <div>
          <label htmlFor="itemName" className="block text-sm font-medium text-neutral-700">Nombre del Objeto</label>
          <input
            type="text"
            id="itemName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full p-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            placeholder="Ej: Mochila azul, Reloj Casio"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-neutral-700">Descripción</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="mt-1 block w-full p-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            placeholder="Describe el objeto con más detalles..."
            required
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-neutral-700">Categoría</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ItemCategory)}
            className="mt-1 block w-full p-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            required
          >
            {categoryOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-neutral-700">Ubicación (Dónde se perdió/encontró)</label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 block w-full p-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            placeholder="Ej: Patio de primaria, Biblioteca"
            required
          />
        </div>

        <div>
          <label htmlFor="reporterName" className="block text-sm font-medium text-neutral-700">Tu Nombre (para contacto)</label>
          <input
            type="text"
            id="reporterName"
            value={reporterName}
            onChange={(e) => setReporterName(e.target.value)}
            className="mt-1 block w-full p-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            placeholder="Tu nombre o identificador"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">Foto del Objeto</label>
          <div className="mt-1 flex items-center space-x-4">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 border border-neutral-300 rounded-md shadow-sm text-sm font-medium text-neutral-700 bg-white hover:bg-neutral-50 flex items-center"
            >
              <CameraIcon className="w-5 h-5 mr-2 text-primary" />
              Tomar/Subir Foto
            </button>
            <input
              type="file"
              accept="image/*"
              capture="environment" 
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden"
            />
            {imagePreview && (
              <img src={imagePreview} alt="Vista previa" className="w-20 h-20 object-cover rounded-md border" />
            )}
          </div>
          <p className="text-xs text-neutral-500 mt-1">Una foto ayuda mucho a identificar el objeto.</p>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={handleCloseModal}
            className="px-4 py-2 border border-neutral-300 rounded-md shadow-sm text-sm font-medium text-neutral-700 bg-white hover:bg-neutral-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            Reportar Objeto
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ReportItemModal;
