import type { ButtonHTMLAttributes, JSX, FC, InputHTMLAttributes } from "react";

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

export const RedSubmitButton: FC<ButtonHTMLAttributes<HTMLButtonElement>> = ({
  children,
  ...rest
}) => {
  return (
    <button
      type="submit"
      className="bg-red-500 rounded p-2 hover:bg-red-400 hover:cursor-pointer "
      {...rest}
    >
      {children}
    </button>
  );
};

export const ErrorMessage: JSX.ElementType = ({ children }) => (
  <p className=" text-sm text-red-500">{children}</p>
);

export const Button: FC<ButtonHTMLAttributes<HTMLButtonElement>> = ({
  children,
  className,
  ...rest
}) => {
  return (
    <button
      className={`border border-gray-600 rounded p-1 cursor-pointer hover:bg-gray-300 hover:text-black ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
