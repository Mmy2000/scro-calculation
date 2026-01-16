import React from "react";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { isValidNumber } from "@/app/utils/calculations";


interface StepThreeProps {
  currentUserIndex: number;
  totalUsers: number;
  currentUserName: string;
  users: string[];
  setCurrentUserName: (value: string) => void;
  onAddUser: () => void;
}

export const StepThree: React.FC<StepThreeProps> = ({
  currentUserIndex,
  totalUsers,
  currentUserName,
  users,
  setCurrentUserName,
  onAddUser,
}) => {
  const handleAddUser = () => {
    if (currentUserName.trim()) {
      onAddUser();
    }
  };

  const isLastUser = currentUserIndex + 1 >= totalUsers;

  return (
    <Card className="max-w-md mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Step 3: Enter User Names
      </h2>

      <p className="text-gray-600 mb-4">
        User {currentUserIndex + 1} of {totalUsers}
      </p>

      <Input
        type="text"
        value={currentUserName}
        onChange={setCurrentUserName}
        onEnter={handleAddUser}
        placeholder={`Enter name for user ${currentUserIndex + 1}`}
        className="mb-4"
      />

      <Button onClick={handleAddUser} className="w-full">
        {isLastUser ? "Create Table" : "Next User"}
      </Button>

      {users.length > 0 && (
        <div className="mt-6">
          <p className="text-sm text-gray-600 mb-2">Added users:</p>
          <div className="flex flex-wrap gap-2">
            {users.map((user, idx) => (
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
  );
};

