
import React from 'react';
import { SheetData } from '../types';

interface DataTableProps {
  data: SheetData;
  isLoading: boolean;
  error: string | null;
  title: string;
}

const DataTable: React.FC<DataTableProps> = ({ data, isLoading, error, title }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        <p className="mt-4 text-gray-500 animate-pulse">Menghubungkan ke Google Sheets...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-8 rounded-2xl text-center">
        <i className="fas fa-exclamation-triangle text-4xl mb-4 text-red-400"></i>
        <h3 className="text-lg font-bold mb-2">Ops! Ada Masalah</h3>
        <p className="text-sm">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-gray-100 border border-dashed border-gray-300 p-12 rounded-2xl text-center">
        <i className="fas fa-folder-open text-4xl mb-4 text-gray-300"></i>
        <p className="text-gray-500">Tidak ada data untuk ditampilkan di menu ini.</p>
      </div>
    );
  }

  const columns = Object.keys(data[0]);

  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-emerald-500 pl-4">{title}</h2>
        <div className="flex gap-2">
            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full flex items-center">
                <i className="fas fa-sync-alt mr-2 text-[10px]"></i> Live Sync
            </span>
        </div>
      </div>

      <div className="overflow-hidden bg-white rounded-2xl shadow-sm border border-gray-200">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {columns.map((col, idx) => (
                  <th key={idx} className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((row, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-emerald-50/30 transition-colors group">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-6 py-4 text-sm text-gray-700 group-hover:text-emerald-900">
                      {row[col] || '-'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
