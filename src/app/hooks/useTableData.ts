// import { useState } from 'react';
// import { initializeTableData } from '../utils/calculations';
// import {  Step } from '../types';
// import { AppState } from '../interfaces';

// export const useTableData = () => {
//   const [state, setState] = useState<AppState>({
//     step: Step.NUM_USERS,
//     numUsers: '',
//     numRows: '',
//     users: [],
//     currentUserIndex: 0,
//     currentUserName: '',
//     tableData: [],
//   });

//   const setNumUsers = (value: string) => {
//     setState(prev => ({ ...prev, numUsers: value }));
//   };

//   const setNumRows = (value: string) => {
//     setState(prev => ({ ...prev, numRows: value }));
//   };

//   const setCurrentUserName = (value: string) => {
//     setState(prev => ({ ...prev, currentUserName: value }));
//   };

//   const proceedToStep = (step: Step) => {
//     setState(prev => ({ ...prev, step }));
//   };

//   const addUser = (userName: string) => {
//     setState(prev => {
//       const newUsers = [...prev.users, userName.trim()];
//       const isLastUser = prev.currentUserIndex + 1 >= parseInt(prev.numUsers);

//       if (isLastUser) {
//         const rows = parseInt(prev.numRows);
//         const initialData = initializeTableData(rows, newUsers.length);
        
//         return {
//           ...prev,
//           users: newUsers,
//           tableData: initialData,
//           step: Step.DATA_TABLE,
//           currentUserName: '',
//         };
//       }

//       return {
//         ...prev,
//         users: newUsers,
//         currentUserIndex: prev.currentUserIndex + 1,
//         currentUserName: '',
//       };
//     });
//   };

//   const updateCell = (rowIndex: number, colIndex: number, value: string) => {
//     setState(prev => {
//       const newData = [...prev.tableData];
//       newData[rowIndex][colIndex] = value;
//       return { ...prev, tableData: newData };
//     });
//   };

//   const reset = () => {
//     setState({
//       step: Step.NUM_USERS,
//       numUsers: '',
//       numRows: '',
//       users: [],
//       currentUserIndex: 0,
//       currentUserName: '',
//       tableData: [],
//     });
//   };

//   return {
//     state,
//     setNumUsers,
//     setNumRows,
//     setCurrentUserName,
//     proceedToStep,
//     addUser,
//     updateCell,
//     reset,
//   };
// };

import { useState, useEffect } from 'react';
import { AppState } from '../interfaces';
import { Step, TableData } from '../types';
import { clearCurrentState, loadCurrentState, saveCurrentState } from '../utils/storage';
import { initializeTableData } from '../utils/calculations';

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

  const [currentTableId, setCurrentTableId] = useState<string | null>(null);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = loadCurrentState();
    if (savedState) {
      setState(savedState);
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (state.step !== Step.NUM_USERS || state.users.length > 0) {
      saveCurrentState(state);
    }
  }, [state]);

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

  const addNewRow = () => {
    setState(prev => {
      const newRow = Array(prev.users.length).fill('');
      return {
        ...prev,
        tableData: [...prev.tableData, newRow],
        numRows: (parseInt(prev.numRows) + 1).toString(),
      };
    });
  };

  const addNewUser = (userName: string) => {
    if (!userName.trim()) return;
    
    setState(prev => {
      const newUsers = [...prev.users, userName.trim()];
      const newTableData = prev.tableData.map(row => [...row, '']);
      
      return {
        ...prev,
        users: newUsers,
        tableData: newTableData,
        numUsers: newUsers.length.toString(),
      };
    });
  };

  const deleteRow = (rowIndex: number) => {
    setState(prev => {
      const newTableData = prev.tableData.filter((_, idx) => idx !== rowIndex);
      return {
        ...prev,
        tableData: newTableData,
        numRows: newTableData.length.toString(),
      };
    });
  };

  const deleteUser = (userIndex: number) => {
    setState(prev => {
      const newUsers = prev.users.filter((_, idx) => idx !== userIndex);
      const newTableData = prev.tableData.map(row => 
        row.filter((_, idx) => idx !== userIndex)
      );
      
      return {
        ...prev,
        users: newUsers,
        tableData: newTableData,
        numUsers: newUsers.length.toString(),
      };
    });
  };

  const loadTable = (users: string[], tableData: TableData, id: string) => {
    setState({
      step: Step.DATA_TABLE,
      numUsers: users.length.toString(),
      numRows: tableData.length.toString(),
      users,
      currentUserIndex: 0,
      currentUserName: '',
      tableData,
    });
    setCurrentTableId(id);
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
    setCurrentTableId(null);
    clearCurrentState();
  };

  return {
    state,
    currentTableId,
    setNumUsers,
    setNumRows,
    setCurrentUserName,
    proceedToStep,
    addUser,
    updateCell,
    addNewRow,
    addNewUser,
    deleteRow,
    deleteUser,
    loadTable,
    reset,
  };
};