import React from "react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { TableData } from "@/app/types";
import { calculateColumnTotal } from "@/app/utils/calculations";
import { Input } from "../ui/Input";


interface StepFourProps {
  users: string[];
  tableData: TableData;
  onCellChange: (rowIndex: number, colIndex: number, value: string) => void;
  onReset: () => void;
}

export const StepFour: React.FC<StepFourProps> = ({
  users,
  tableData,
  onCellChange,
  onReset,
}) => {
  return (
    <Card>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Data Entry Table
        </h2>
        <Button onClick={onReset} variant="secondary">
          Reset
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-indigo-600 text-white">
              <th className="border border-indigo-500 px-4 py-3 text-left">
                Row #
              </th>
              {users.map((user, idx) => (
                <th
                  key={idx}
                  className="border border-indigo-500 px-4 py-3 text-left"
                >
                  {user}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {tableData.map((row, rowIdx) => (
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
                        onCellChange(rowIdx, colIdx, e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-200 rounded text-gray-950
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </td>
                ))}
              </tr>
            ))}

            <tr className="bg-indigo-100 font-bold">
              <td className="border border-gray-300 px-4 py-3 text-gray-800">
                Total
              </td>
              {users.map((_, idx) => (
                <td
                  key={idx}
                  className="border border-gray-300 px-4 py-3 text-indigo-900"
                >
                  {calculateColumnTotal(tableData, idx)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  );
};