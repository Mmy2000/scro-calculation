import { Step, TableData } from "../types";

export interface AppState {
  step: Step;
  numUsers: string;
  numRows: string;
  users: string[];
  currentUserIndex: number;
  currentUserName: string;
  tableData: TableData;
}

export interface InputProps {
  type?: "text" | "number";
  value: string;
  onChange: (value: string) => void;
  onEnter?: () => void;
  placeholder?: string;
  min?: string;
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export interface StepFourProps {
  users: string[];
  tableData: TableData;
  onCellChange: (rowIndex: number, colIndex: number, value: string) => void;
  onReset: () => void;
}

export interface StepTwoProps {
  numRows: string;
  setNumRows: (value: string) => void;
  onNext: () => void;
}

export interface StepOneProps {
  numUsers: string;
  setNumUsers: (value: string) => void;
  onNext: () => void;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  className?: string;
  disabled?: boolean;
}

export interface StepThreeProps {
  currentUserIndex: number;
  totalUsers: number;
  currentUserName: string;
  users: string[];
  setCurrentUserName: (value: string) => void;
  onAddUser: () => void;
}

export interface SavedTable {
  id: string;
  name: string;
  users: string[];
  tableData: TableData;
  createdAt: string;
  updatedAt: string;
}