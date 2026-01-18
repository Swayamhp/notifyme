import React from "react";

interface ButtonProps {
  width?: number;
  height?: number;
  children: React.ReactNode;
}

const Button = ({ children, width, height }: ButtonProps) => {
  return (
    <button
      className="bg-accent text-shadow-white px-4 py-2 cursor-pointer rounded-md hover:brightness-110 transition"
      style={{ width, height }}
    >
      {children}
    </button>
  );
};

export default Button;
