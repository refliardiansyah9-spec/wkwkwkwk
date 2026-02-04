
export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  sheetName: string;
}

export type SheetData = Array<Record<string, string>>;

export interface AppState {
  activeMenuId: string;
  isLoading: boolean;
  error: string | null;
  data: SheetData;
  sheetId: string;
}
