import React from "react";

type Props = {
  size?: number;       // in px
  border?: number;     // border thickness in px
  color?: string;      // tailwind color class
};

export default function Loader({
  size = 16,
  border = 2,
  color = "border-gray-400",
}: Props) {
  return (
    <div
      className={`rounded-full border-t-transparent animate-spin ${color}`}
      style={{
        width: size,
        height: size,
        borderWidth: border,
      }}
    />
  );
}
