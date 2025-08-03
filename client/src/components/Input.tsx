import type { FC, InputHTMLAttributes } from "react";

// Add all small components to one place
export const Input: FC<InputHTMLAttributes<HTMLInputElement>> = ({
  ...rest
}) => {
  return (
    <input
      required
      {...rest}
      className="bg-gray-100 text-black p-0.5 rounded "
    />
  );
};
