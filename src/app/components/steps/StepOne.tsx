import React from "react";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { isValidNumber } from "@/app/utils/calculations";

interface StepOneProps {
  numUsers: string;
  setNumUsers: (value: string) => void;
  onNext: () => void;
}

export const StepOne: React.FC<StepOneProps> = ({
  numUsers,
  setNumUsers,
  onNext,
}) => {
  const handleNext = () => {
    if (isValidNumber(numUsers)) {
      onNext();
    }
  };

  return (
    <Card className="max-w-md mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Step 1: Number of Users
      </h2>
      <Input
        type="number"
        value={numUsers}
        onChange={setNumUsers}
        onEnter={handleNext}
        placeholder="Enter number of users"
        min="1"
        className="mb-4"
      />
      <Button onClick={handleNext} className="w-full">
        Next
      </Button>
    </Card>
  );
};
