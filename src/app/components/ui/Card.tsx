import { CardProps } from "@/app/interfaces";
import React from "react";

export const Card: React.FC<CardProps> = ({ children, className = "" }) => {
  return (
    <div className={`bg-white rounded-lg shadow-lg p-8 ${className}`}>
      {children}
    </div>
  );
};
