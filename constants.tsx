
import { MenuItem } from './types';

export const DEFAULT_SHEET_ID = '1-XF8_r9V_2pE-0W5B4qGf-q9l6M7_W_p6m5BqGfW4'; // Placeholder ID

export const MENU_ITEMS: MenuItem[] = [
  { id: 'struktur', label: 'Struktur Panitia', icon: 'fa-sitemap', sheetName: 'Struktur Panitia' },
  { id: 'jadwal', label: 'Jadwal Jaga', icon: 'fa-calendar-alt', sheetName: 'Jadwal Jaga' },
  { id: 'ketua', label: 'Ketua', icon: 'fa-user-tie', sheetName: 'Ketua' },
  { id: 'sekretaris', label: 'Sekretaris', icon: 'fa-file-signature', sheetName: 'Sekretaris' },
  { id: 'bendahara', label: 'Bendahara', icon: 'fa-wallet', sheetName: 'Bendahara' },
  { id: 'konsumsi', label: 'Konsumsi', icon: 'fa-utensils', sheetName: 'Konsumsi' },
  { id: 'informasi', label: 'Informasi', icon: 'fa-info-circle', sheetName: 'Informasi' },
  { id: 'sarpras', label: 'Sarpras', icon: 'fa-tools', sheetName: 'Sarpras' },
  { id: 'emiss', label: 'PJ Emiss', icon: 'fa-database', sheetName: 'PJ Emiss' },
];
