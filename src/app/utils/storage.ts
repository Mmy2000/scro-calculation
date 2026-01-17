import { AppState, SavedTable } from "../interfaces";

const STORAGE_KEYS = {
  CURRENT_STATE: 'user-table-tracker-state',
  HISTORY: 'user-table-tracker-history',
};

const MAX_HISTORY = 10;

export const saveCurrentState = (state: AppState): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.CURRENT_STATE, JSON.stringify(state));
  } catch (error) {
    console.error('Error saving state:', error);
  }
};

export const loadCurrentState = (): AppState | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_STATE);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Error loading state:', error);
    return null;
  }
};

export const clearCurrentState = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_STATE);
  } catch (error) {
    console.error('Error clearing state:', error);
  }
};

export const saveTableToHistory = (
  users: string[],
  tableData: string[][],
  name?: string
): void => {
  try {
    const history = getHistory();
    const newTable: SavedTable = {
      id: Date.now().toString(),
      name: name || `Table ${new Date().toLocaleString()}`,
      users,
      tableData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedHistory = [newTable, ...history].slice(0, MAX_HISTORY);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error saving to history:', error);
  }
};

export const getHistory = (): SavedTable[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error loading history:', error);
    return [];
  }
};

export const updateTableInHistory = (
  id: string,
  users: string[],
  tableData: string[][]
): void => {
  try {
    const history = getHistory();
    const updatedHistory = history.map((table) =>
      table.id === id
        ? { ...table, users, tableData, updatedAt: new Date().toISOString() }
        : table
    );
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error updating history:', error);
  }
};

export const deleteTableFromHistory = (id: string): void => {
  try {
    const history = getHistory();
    const updatedHistory = history.filter((table) => table.id !== id);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error deleting from history:', error);
  }
};