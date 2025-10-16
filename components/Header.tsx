
import React from 'react';
import { APP_TITLE, APP_SUBTITLE } from '../constants';
import PlusCircleIcon from './icons/PlusCircleIcon';

interface HeaderProps {
  onOpenReportModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenReportModal }) => {
  return (
    <header className="bg-primary text-white p-6 shadow-md sticky top-0 z-40">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">{APP_TITLE}</h1>
          <p className="text-sm opacity-90">{APP_SUBTITLE}</p>
        </div>
        <button
          onClick={onOpenReportModal}
          className="bg-accent hover:bg-yellow-400 text-neutral-800 font-semibold py-2 px-4 rounded-lg shadow flex items-center transition-colors"
          title="Reportar Objeto"
        >
          <PlusCircleIcon className="w-5 h-5 mr-2" />
          Reportar
        </button>
      </div>
    </header>
  );
};

export default Header;
