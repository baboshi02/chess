import type { FC, InputHTMLAttributes } from "react";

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
