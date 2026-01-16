import { useState } from 'react';
import { initializeTableData } from '../utils/calculations';
import { AppState, Step } from '../types';

export const useTableData = () => {
  const [state, setState] = useState<AppState>({
    step: Step.NUM_USERS,
    numUsers: '',
    numRows: '',
    users: [],
    currentUserIndex: 0,
    currentUserName: '',
    tableData: [],
  });

  const setNumUsers = (value: string) => {
    setState(prev => ({ ...prev, numUsers: value }));
  };

  const setNumRows = (value: string) => {
    setState(prev => ({ ...prev, numRows: value }));
  };

  const setCurrentUserName = (value: string) => {
    setState(prev => ({ ...prev, currentUserName: value }));
  };

  const proceedToStep = (step: Step) => {
    setState(prev => ({ ...prev, step }));
  };

  const addUser = (userName: string) => {
    setState(prev => {
      const newUsers = [...prev.users, userName.trim()];
      const isLastUser = prev.currentUserIndex + 1 >= parseInt(prev.numUsers);

      if (isLastUser) {
        const rows = parseInt(prev.numRows);
        const initialData = initializeTableData(rows, newUsers.length);
        
        return {
          ...prev,
          users: newUsers,
          tableData: initialData,
          step: Step.DATA_TABLE,
          currentUserName: '',
        };
      }

      return {
        ...prev,
        users: newUsers,
        currentUserIndex: prev.currentUserIndex + 1,
        currentUserName: '',
      };
    });
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    setState(prev => {
      const newData = [...prev.tableData];
      newData[rowIndex][colIndex] = value;
      return { ...prev, tableData: newData };
    });
  };

  const reset = () => {
    setState({
      step: Step.NUM_USERS,
      numUsers: '',
      numRows: '',
      users: [],
      currentUserIndex: 0,
      currentUserName: '',
      tableData: [],
    });
  };

  return {
    state,
    setNumUsers,
    setNumRows,
    setCurrentUserName,
    proceedToStep,
    addUser,
    updateCell,
    reset,
  };
};