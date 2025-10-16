
import React from 'react';
import { ItemCategory, ItemStatus, FilterState } from '../types';
import { CATEGORIES_OPTIONS, STATUS_OPTIONS } from '../constants';

interface FilterControlsProps {
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({ filters, onFilterChange }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="statusFilter" className="block text-sm font-medium text-neutral-700 mb-1">
            Filtrar por Estado:
          </label>
          <select
            id="statusFilter"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value as ItemStatus | 'all')}
            className="w-full p-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          >
            {STATUS_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="categoryFilter" className="block text-sm font-medium text-neutral-700 mb-1">
            Filtrar por Categoría:
          </label>
          <select
            id="categoryFilter"
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value as ItemCategory | 'all')}
            className="w-full p-2 border border-neutral-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          >
            {CATEGORIES_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;
