import React from "react";

interface InputProps {
  type?: "text" | "number";
  value: string;
  onChange: (value: string) => void;
  onEnter?: () => void;
  placeholder?: string;
  min?: string;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  type = "text",
  value,
  onChange,
  onEnter,
  placeholder,
  min,
  className = "",
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onEnter) {
      onEnter();
    }
  };

  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      min={min}
      className={`w-full px-4 py-3 border border-gray-300 rounded-lg 
        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent  text-gray-950
        ${className}`}
    />
  );
};
