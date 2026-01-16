"use client";

import React from "react";
import { useTableData } from "../hooks/useTableData";
import { StepOne } from "./steps/StepOne";
import { StepTwo } from "./steps/StepTwo";
import { StepThree } from "./steps/StepThree";
import { StepFour } from "./steps/StepFour";
import { Step } from "../types";


export default function UserTableTracker() {
  const {
    state,
    setNumUsers,
    setNumRows,
    setCurrentUserName,
    proceedToStep,
    addUser,
    updateCell,
    reset,
  } = useTableData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-indigo-900 mb-8">
          User Data Table Tracker
        </h1>

        {state.step === Step.NUM_USERS && (
          <StepOne
            numUsers={state.numUsers}
            setNumUsers={setNumUsers}
            onNext={() => proceedToStep(Step.NUM_ROWS)}
          />
        )}

        {state.step === Step.NUM_ROWS && (
          <StepTwo
            numRows={state.numRows}
            setNumRows={setNumRows}
            onNext={() => proceedToStep(Step.USER_NAMES)}
          />
        )}

        {state.step === Step.USER_NAMES && (
          <StepThree
            currentUserIndex={state.currentUserIndex}
            totalUsers={parseInt(state.numUsers)}
            currentUserName={state.currentUserName}
            users={state.users}
            setCurrentUserName={setCurrentUserName}
            onAddUser={() => addUser(state.currentUserName)}
          />
        )}

        {state.step === Step.DATA_TABLE && (
          <StepFour
            users={state.users}
            tableData={state.tableData}
            onCellChange={updateCell}
            onReset={reset}
          />
        )}
      </div>
    </div>
  );
}
