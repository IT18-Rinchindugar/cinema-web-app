import { ReactElement, ReactNode } from "react";
import { ColorTypes } from "./Color";

export type ButtonProps = {
  children: ReactElement | ReactNode;
  bgColor?: ColorTypes;
  onClick?: () => void;
  height?: string;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};
