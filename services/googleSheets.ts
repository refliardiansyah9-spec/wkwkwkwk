
import { SheetData } from '../types';

/**
 * Fetches data from a specific sheet tab using the CSV export method.
 * This requires the sheet to be "Published to Web".
 */
export async function fetchSheetData(sheetId: string, sheetName: string): Promise<SheetData> {
  // Using gviz/tq with out:csv is robust for named sheets without needing GIDs
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
  
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      const errorBody = await response.text().catch(() => 'No error body');
      console.error(`HTTP Error ${response.status}: ${errorBody}`);
      throw new Error(`Gagal mengambil data (Status: ${response.status}). Pastikan ID Sheet dan Nama Tab sudah benar.`);
    }
    
    const csvText = await response.text();
    
    // Check if the response is HTML (login page) instead of CSV
    if (csvText.includes('<!DOCTYPE html>') || csvText.includes('login.google.com')) {
      throw new Error('Akses ditolak. Pastikan Google Sheet sudah di-set "Anyone with the link can view" dan di-"Publish to Web".');
    }

    return parseCSV(csvText);
  } catch (error: any) {
    console.error('Error fetching sheet data:', error);
    throw error;
  }
}

/**
 * Robust CSV Parser that handles quoted values and commas within quotes
 */
function parseCSV(csv: string): SheetData {
  const lines: string[] = [];
  let currentLine = '';
  let inQuotes = false;

  // Split lines correctly considering quotes
  for (let i = 0; i < csv.length; i++) {
    const char = csv[i];
    if (char === '"') inQuotes = !inQuotes;
    if (char === '\n' && !inQuotes) {
      lines.push(currentLine);
      currentLine = '';
    } else {
      currentLine += char;
    }
  }
  if (currentLine) lines.push(currentLine);

  if (lines.length === 0) return [];

  const parseRow = (rowStr: string) => {
    const cells = [];
    let cell = '';
    let insideQuotes = false;
    
    for (let i = 0; i < rowStr.length; i++) {
      const char = rowStr[i];
      if (char === '"') {
        insideQuotes = !insideQuotes;
      } else if (char === ',' && !insideQuotes) {
        cells.push(cell.trim());
        cell = '';
      } else {
        cell += char;
      }
    }
    cells.push(cell.trim());
    return cells;
  };

  const headers = parseRow(lines[0]);
  const results: SheetData = [];

  for (let i = 1; i < lines.length; i++) {
    const rowValues = parseRow(lines[i]);
    if (rowValues.length <= 1 && !rowValues[0]) continue; // Skip empty lines
    
    const rowObject: Record<string, string> = {};
    headers.forEach((header, index) => {
      if (header) {
        rowObject[header] = rowValues[index] || '';
      }
    });
    results.push(rowObject);
  }

  return results;
}
