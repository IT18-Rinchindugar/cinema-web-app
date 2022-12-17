/* eslint-disable react/button-has-type */
import React from "react";
import { ButtonProps } from "@/types/elements/Button";
import Colors from "constants/Colors";
import styles from "./button.module.css";

function Button({
  children,
  bgColor = "green",
  onClick,
  className,
  type = "button",
  disabled,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.container} ${className}`}
      style={{ backgroundColor: Colors[bgColor] }}
      disabled={disabled}
    >
      <div className="flex items-center justify-center">{children}</div>
    </button>
  );
}

export default Button;
