import { TableData } from "../types";

/**
 * Calculate the total for a specific column
 */
export const calculateColumnTotal = (
  tableData: TableData,
  columnIndex: number
): string => {
  const total = tableData.reduce((sum, row) => {
    const value = parseFloat(row[columnIndex]) || 0;
    return sum + value;
  }, 0);
  
  return total.toFixed(2);
};

/**
 * Initialize empty table data
 */
export const initializeTableData = (
  rows: number,
  columns: number
): TableData => {
  return Array(rows)
    .fill(null)
    .map(() => Array(columns).fill(''));
};

/**
 * Validate numeric input
 */
export const isValidNumber = (value: string): boolean => {
  const num = parseInt(value);
  return !isNaN(num) && num > 0;
};
