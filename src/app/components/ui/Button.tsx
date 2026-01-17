import { ButtonProps } from "@/app/interfaces";
import React from "react";

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled = false
}) => {
   const baseStyles =
     "px-4 py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed";

   const variantStyles = {
     primary: "bg-indigo-600 text-white hover:bg-indigo-700",
     secondary: "bg-gray-500 text-white hover:bg-gray-600",
     success: "bg-green-600 text-white hover:bg-green-700",
     danger: "bg-red-600 text-white hover:bg-red-700",
   };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
