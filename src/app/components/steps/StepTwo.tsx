import React from "react";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { isValidNumber } from "@/app/utils/calculations";

interface StepTwoProps {
  numRows: string;
  setNumRows: (value: string) => void;
  onNext: () => void;
}

export const StepTwo: React.FC<StepTwoProps> = ({
  numRows,
  setNumRows,
  onNext,
}) => {
  const handleNext = () => {
    if (isValidNumber(numRows)) {
      onNext();
    }
  };

  return (
    <Card className="max-w-md mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Step 2: Number of Rows
      </h2>
      <Input
        type="number"
        value={numRows}
        onChange={setNumRows}
        onEnter={handleNext}
        placeholder="Enter number of rows"
        min="1"
        className="mb-4"
      />
      <Button onClick={handleNext} className="w-full">
        Next
      </Button>
    </Card>
  );
};
