"use client";

import { useEffect, useState } from "react";
import { AppState } from "../interfaces";
import { Step, TableData } from "../types";
import {
  clearCurrentState,
  getHistory,
  loadCurrentState,
  saveCurrentState,
  saveTableToHistory,
  updateTableInHistory,
} from "../utils/storage";
import {
  calculateColumnTotal,
  initializeTableData,
  isValidNumber,
} from "../utils/calculations";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { Input } from "./ui/Input";
import { Modal } from "./ui/Modal";
import { History } from "./History";

export default function UserTableTracker() {
  const [state, setState] = useState<AppState>({
    step: Step.NUM_USERS,
    numUsers: "",
    numRows: "",
    users: [],
    currentUserIndex: 0,
    currentUserName: "",
    tableData: [],
  });

  const [currentTableId, setCurrentTableId] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [newUserName, setNewUserName] = useState("");
  const [tableName, setTableName] = useState("");
  const [showSaveInput, setShowSaveInput] = useState(false);
  const [historyRefresh, setHistoryRefresh] = useState(0);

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

  const proceedToStep = (step: Step) => {
    setState((prev) => ({ ...prev, step }));
  };

  const goBack = () => {
    if (state.step === Step.NUM_ROWS) {
      proceedToStep(Step.NUM_USERS);
    } else if (state.step === Step.USER_NAMES) {
      // When going back from user names, reset the user collection
      setState(prev => ({
        ...prev,
        step: Step.NUM_ROWS,
        users: [],
        currentUserIndex: 0,
        currentUserName: '',
      }));
    }
  };

  const addUser = (userName: string) => {
    setState((prev) => {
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
          currentUserName: "",
        };
      }

      return {
        ...prev,
        users: newUsers,
        currentUserIndex: prev.currentUserIndex + 1,
        currentUserName: "",
      };
    });
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    setState((prev) => {
      const newData = [...prev.tableData];
      newData[rowIndex][colIndex] = value;
      return { ...prev, tableData: newData };
    });
  };

  const addNewRow = () => {
    setState((prev) => {
      const newRow = Array(prev.users.length).fill("");
      return {
        ...prev,
        tableData: [...prev.tableData, newRow],
        numRows: (parseInt(prev.numRows) + 1).toString(),
      };
    });
  };

  const addNewUser = () => {
    if (!newUserName.trim()) return;

    setState((prev) => {
      const newUsers = [...prev.users, newUserName.trim()];
      const newTableData = prev.tableData.map((row) => [...row, ""]);

      return {
        ...prev,
        users: newUsers,
        tableData: newTableData,
        numUsers: newUsers.length.toString(),
      };
    });
    setNewUserName("");
  };

  const deleteRow = (rowIndex: number) => {
    setState((prev) => {
      const newTableData = prev.tableData.filter((_, idx) => idx !== rowIndex);
      return {
        ...prev,
        tableData: newTableData,
        numRows: newTableData.length.toString(),
      };
    });
  };

  const deleteUser = (userIndex: number) => {
    setState((prev) => {
      const newUsers = prev.users.filter((_, idx) => idx !== userIndex);
      const newTableData = prev.tableData.map((row) =>
        row.filter((_, idx) => idx !== userIndex),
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
      currentUserName: "",
      tableData,
    });
    setCurrentTableId(id);
    setShowHistory(false);
  };

  const handleSaveTable = () => {
    const name = tableName.trim() || `Table ${new Date().toLocaleString()}`;

    if (currentTableId) {
      updateTableInHistory(currentTableId, state.users, state.tableData);
    } else {
      saveTableToHistory(state.users, state.tableData, name);
    }

    setShowSaveInput(false);
    setTableName("");
    setHistoryRefresh((prev) => prev + 1);
    alert("Table saved successfully!");
  };

  const reset = () => {
    setState({
      step: Step.NUM_USERS,
      numUsers: "",
      numRows: "",
      users: [],
      currentUserIndex: 0,
      currentUserName: "",
      tableData: [],
    });
    setCurrentTableId(null);
    clearCurrentState();
  };

  const resetTableData = () => {
    if (confirm("Are you sure you want to reset all table data to 0?")) {
      setState((prev) => ({
        ...prev,
        tableData: prev.tableData.map((row) => row.map(() => "")),
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-900">
            User Data Table Tracker
          </h1>
          <Button onClick={() => setShowHistory(true)} variant="secondary">
            View History ({getHistory().length})
          </Button>
        </div>

        {/* Step 1: Number of Users */}
        {state.step === Step.NUM_USERS && (
          <Card className="max-w-md mx-auto">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Step 1: Number of Users
            </h2>
            <Input
              type="number"
              value={state.numUsers}
              onChange={(value) =>
                setState((prev) => ({ ...prev, numUsers: value }))
              }
              onEnter={() =>
                isValidNumber(state.numUsers) && proceedToStep(Step.NUM_ROWS)
              }
              placeholder="Enter number of users"
              min="1"
              className="mb-4"
            />
            <Button
              onClick={() =>
                isValidNumber(state.numUsers) && proceedToStep(Step.NUM_ROWS)
              }
              className="w-full"
            >
              Next
            </Button>
          </Card>
        )}

        {/* Step 2: Number of Rows */}
        {state.step === Step.NUM_ROWS && (
          <Card className="max-w-md mx-auto">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Step 2: Number of Rows
            </h2>
            <Input
              type="number"
              value={state.numRows}
              onChange={(value) =>
                setState((prev) => ({ ...prev, numRows: value }))
              }
              onEnter={() =>
                isValidNumber(state.numRows) && proceedToStep(Step.USER_NAMES)
              }
              placeholder="Enter number of rows"
              min="1"
              className="mb-4"
            />
            <div className="flex gap-4">
              <Button onClick={goBack} variant="secondary" className="w-full">
                Back
              </Button>
              <Button
                onClick={() =>
                  isValidNumber(state.numRows) && proceedToStep(Step.USER_NAMES)
                }
                className="w-full"
              >
                Next
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Enter User Names */}
        {state.step === Step.USER_NAMES && (
          <Card className="max-w-md mx-auto">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Step 3: Enter User Names
            </h2>

            <p className="text-gray-600 mb-4">
              User {state.currentUserIndex + 1} of {state.numUsers}
            </p>

            <Input
              type="text"
              value={state.currentUserName}
              onChange={(value) =>
                setState((prev) => ({ ...prev, currentUserName: value }))
              }
              onEnter={() =>
                state.currentUserName.trim() && addUser(state.currentUserName)
              }
              placeholder={`Enter name for user ${state.currentUserIndex + 1}`}
              className="mb-4"
            />

            <div className="flex gap-4">
              <Button onClick={goBack} variant="secondary" className="w-full">
                Back
              </Button>
              <Button
                onClick={() =>
                  state.currentUserName.trim() && addUser(state.currentUserName)
                }
                className="w-full"
              >
                {state.currentUserIndex + 1 >= parseInt(state.numUsers)
                  ? "Create Table"
                  : "Next User"}
              </Button>
            </div>

            {state.users.length > 0 && (
              <div className="mt-6">
                <p className="text-sm text-gray-600 mb-2">Added users:</p>
                <div className="flex flex-wrap gap-2">
                  {state.users.map((user, idx) => (
                    <span
                      key={idx}
                      className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm"
                    >
                      {user}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Step 4: Data Table */}
        {state.step === Step.DATA_TABLE && (
          <Card>
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
              <h2 className="text-2xl font-semibold text-gray-800">
                Data Entry Table
              </h2>
              <div className="flex gap-2 flex-wrap">
                {!showSaveInput ? (
                  <Button
                    onClick={() => setShowSaveInput(true)}
                    variant="success"
                  >
                    {currentTableId ? "Update Table" : "Save Table"}
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      value={tableName}
                      onChange={setTableName}
                      placeholder="Table name (optional)"
                      className="w-64"
                    />
                    <Button onClick={handleSaveTable} variant="success">
                      Confirm
                    </Button>
                    <Button
                      onClick={() => setShowSaveInput(false)}
                      variant="secondary"
                    >
                      Cancel
                    </Button>
                  </div>
                )}
                <Button onClick={reset} variant="secondary">
                  New Table
                </Button>
              </div>
            </div>

            {/* Add User/Row Section */}
            <div className="mb-6 flex gap-2 flex-wrap">
              <Input
                type="text"
                value={newUserName}
                onChange={setNewUserName}
                onEnter={addNewUser}
                placeholder="Add new user..."
                className="flex-1 min-w-[200px]"
              />
              <Button onClick={addNewUser} variant="primary">
                Add User
              </Button>
              <Button onClick={addNewRow} variant="primary">
                Add Row
              </Button>
              <Button onClick={resetTableData} variant="danger">
                Reset Data
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-indigo-600 text-white">
                    <th className="border border-indigo-500 px-4 py-3 text-left">
                      Row #
                    </th>
                    {state.users.map((user, idx) => (
                      <th
                        key={idx}
                        className="border border-indigo-500 px-4 py-3 text-left"
                      >
                        <div className="flex justify-between items-center gap-2">
                          <span>{user}</span>
                          <button
                            onClick={() => {
                              if (confirm(`Delete user "${user}"?`)) {
                                deleteUser(idx);
                              }
                            }}
                            className="text-red-300 hover:text-red-100 font-bold"
                          >
                            ×
                          </button>
                        </div>
                      </th>
                    ))}
                    <th className="border border-indigo-500 px-4 py-3 text-left">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {state.tableData.map((row, rowIdx) => (
                    <tr key={rowIdx} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-semibold text-gray-700">
                        {rowIdx + 1}
                      </td>
                      {row.map((cell, colIdx) => (
                        <td key={colIdx} className="border border-gray-300 p-2">
                          <input
                            type="number"
                            step="0.01"
                            value={cell}
                            onChange={(e) =>
                              updateCell(rowIdx, colIdx, e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-200 rounded text-gray-950 focus:outline-none 
                              focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          />
                        </td>
                      ))}
                      <td className="border border-gray-300 p-2 text-center">
                        <button
                          onClick={() => {
                            if (confirm("Delete this row?")) {
                              deleteRow(rowIdx);
                            }
                          }}
                          className="text-red-600 hover:text-red-800 font-bold px-2"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  <tr className="bg-indigo-100 font-bold">
                    <td className="border border-gray-300 px-4 py-3 text-gray-800">
                      Total
                    </td>
                    {state.users.map((_, idx) => (
                      <td
                        key={idx}
                        className="border border-gray-300 px-4 py-3 text-indigo-900"
                      >
                        {calculateColumnTotal(state.tableData, idx)}
                      </td>
                    ))}
                    <td className="border border-gray-300"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* History Modal */}
        <Modal
          isOpen={showHistory}
          onClose={() => setShowHistory(false)}
          title="Table History"
        >
          <History
            onLoadTable={loadTable}
            onRefresh={() => setHistoryRefresh((prev) => prev + 1)}
          />
        </Modal>
      </div>
    </div>
  );
}
