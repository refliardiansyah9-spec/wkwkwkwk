
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import DataTable from './components/DataTable';
import { MENU_ITEMS, DEFAULT_SHEET_ID } from './constants';
import { MenuItem, SheetData } from './types';
import { fetchSheetData } from './services/googleSheets';

const App: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<MenuItem>(MENU_ITEMS[0]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [data, setData] = useState<SheetData>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sheetId, setSheetId] = useState(() => {
    return localStorage.getItem('pps_sheet_id') || DEFAULT_SHEET_ID;
  });

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      if (sheetId === DEFAULT_SHEET_ID) {
        throw new Error('Anda masih menggunakan ID contoh. Silakan ganti dengan ID Google Sheet Anda di tombol "Ganti ID Sheet".');
      }
      const result = await fetchSheetData(sheetId, activeMenu.sheetName);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Gagal memuat data. Periksa koneksi atau ID Sheet Anda.');
    } finally {
      setIsLoading(false);
    }
  }, [sheetId, activeMenu]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleUpdateSheetId = () => {
    const newId = prompt('Masukkan ID Google Sheet Anda (dari URL):\nContoh: 1-XF8_..._p6m5BqGfW4', sheetId === DEFAULT_SHEET_ID ? '' : sheetId);
    if (newId && newId.trim() !== '' && newId !== sheetId) {
      setSheetId(newId.trim());
      localStorage.setItem('pps_sheet_id', newId.trim());
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        activeId={activeMenu.id} 
        isOpen={isSidebarOpen} 
        onSelect={setActiveMenu}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0 bg-gray-50">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Open Menu"
            >
              <i className="fas fa-bars"></i>
            </button>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest leading-none mb-1">Dashboard</span>
              <span className="text-sm text-gray-800 font-semibold leading-none">PPSB Digital Panitia</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={handleUpdateSheetId}
              className={`
                hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all
                ${sheetId === DEFAULT_SHEET_ID 
                  ? 'bg-amber-100 text-amber-700 border border-amber-200 animate-pulse' 
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100'}
              `}
            >
              <i className="fas fa-key"></i>
              {sheetId === DEFAULT_SHEET_ID ? 'Set ID Sheet Anda' : 'Ganti ID Sheet'}
            </button>
            <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block"></div>
            <div className="flex items-center gap-2 text-gray-400 hover:text-emerald-600 cursor-pointer transition-colors">
               <i className="far fa-bell text-lg"></i>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {/* Alert for default ID */}
            {sheetId === DEFAULT_SHEET_ID && (
              <div className="mb-8 bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <i className="fas fa-info-circle text-amber-400"></i>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-amber-700 font-medium">
                      Ini adalah data simulasi. Klik tombol <strong>"Set ID Sheet Anda"</strong> di kanan atas untuk menghubungkan Google Sheet PPSB Anda sendiri.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                  <i className="fas fa-users text-xl"></i>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Panitia</p>
                  <p className="text-xl font-bold text-gray-800">42 Personil</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                  <i className="fas fa-clock text-xl"></i>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status Operasional</p>
                  <p className="text-xl font-bold text-gray-800">Aktif (Sesi 1)</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                  <i className="fas fa-bullhorn text-xl"></i>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Informasi Terkini</p>
                  <p className="text-xl font-bold text-gray-800 italic">"Pendaftaran Dibuka"</p>
                </div>
              </div>
            </div>

            <DataTable 
              data={data} 
              isLoading={isLoading} 
              error={error} 
              title={activeMenu.label}
            />

            {/* Footer */}
            <footer className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-400 text-sm">
              <p>&copy; 2024 PPSB Digital Solution. Sistem Sinkronisasi Google Sheets.</p>
              <div className="mt-4 flex justify-center gap-6">
                 <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${error ? 'bg-red-500' : 'bg-emerald-500'}`}></span>
                    <span>{error ? 'Terputus' : 'Database Terhubung'}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span>Keamanan Terenkripsi</span>
                 </div>
              </div>
            </footer>
          </div>
        </div>
      </main>

      {/* Floating Action Button for ID Change (Mobile) */}
      <button 
        onClick={handleUpdateSheetId}
        className="fixed bottom-6 right-6 sm:hidden w-14 h-14 bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center z-30 active:scale-95 transition-transform"
      >
        <i className="fas fa-key text-xl"></i>
      </button>
    </div>
  );
};

export default App;
