export enum Step {
  NUM_USERS = 1,
  NUM_ROWS = 2,
  USER_NAMES = 3,
  DATA_TABLE = 4,
}

export type TableData = string[][];

export interface AppState {
  step: Step;
  numUsers: string;
  numRows: string;
  users: string[];
  currentUserIndex: number;
  currentUserName: string;
  tableData: TableData;
}