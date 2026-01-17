import { useEffect, useState } from "react";
import { SavedTable } from "../interfaces";
import { deleteTableFromHistory, getHistory } from "../utils/storage";
import { Button } from "./ui/Button";

export const History: React.FC<{
  onLoadTable: (users: string[], tableData: string[][], id: string) => void;
  onRefresh: () => void;
}> = ({ onLoadTable, onRefresh }) => {
  const [history, setHistory] = useState<SavedTable[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    setHistory(getHistory());
  };

  useEffect(() => {
    loadHistory();
  }, [onRefresh]);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this table?")) {
      deleteTableFromHistory(id);
      loadHistory();
    }
  };

  if (history.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        No saved tables yet. Create your first table!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {history.map((table) => (
        <div
          key={table.id}
          className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-semibold text-lg text-gray-800">
                {table.name}
              </h3>
              <p className="text-sm text-gray-500">
                Created: {new Date(table.createdAt).toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">
                Updated: {new Date(table.updatedAt).toLocaleString()}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() =>
                  onLoadTable(table.users, table.tableData, table.id)
                }
                variant="primary"
                className="text-sm"
              >
                Load
              </Button>
              <Button
                onClick={() => handleDelete(table.id)}
                variant="danger"
                className="text-sm"
              >
                Delete
              </Button>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            <span className="font-medium">{table.users.length}</span> users ×{" "}
            <span className="font-medium">{table.tableData.length}</span> rows
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {table.users.map((user, idx) => (
              <span
                key={idx}
                className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs"
              >
                {user}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};