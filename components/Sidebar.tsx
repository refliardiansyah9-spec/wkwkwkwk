
import React from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

interface SidebarProps {
  activeId: string;
  isOpen: boolean;
  onSelect: (item: MenuItem) => void;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeId, isOpen, onSelect, onClose }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-emerald-900 text-white z-50 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static
      `}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
              <i className="fas fa-mosque text-xl"></i>
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight text-emerald-50">PPSB Digital</h1>
              <p className="text-xs text-emerald-300">Panel Panitia</p>
            </div>
          </div>
          
          <nav className="flex-1 space-y-1 custom-scrollbar overflow-y-auto pr-2">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelect(item);
                  onClose();
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium
                  ${activeId === item.id 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-900/50' 
                    : 'text-emerald-300 hover:bg-emerald-800 hover:text-white'}
                `}
              >
                <i className={`fas ${item.icon} w-5`}></i>
                {item.label}
              </button>
            ))}
          </nav>
          
          <div className="mt-auto pt-6 border-t border-emerald-800">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-emerald-700 flex items-center justify-center text-xs">
                AD
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold truncate">Admin PPSB</p>
                <p className="text-[10px] text-emerald-400">Pusat Data Terpadu</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
