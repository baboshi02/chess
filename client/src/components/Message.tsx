import type { JSX } from "react";

export const ErrorMessage: JSX.ElementType = ({ children }) => (
  <p className=" text-sm text-red-500">{children}</p>
);
