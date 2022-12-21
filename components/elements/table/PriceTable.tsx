import { TitleType } from "@/types/elements/Typography";
import React from "react";
import { Heading } from "../typography";

type PriceTableProps = {
  label: string;
  className?: string;
  type?: TitleType;
};

function PriceTable({ className, label, type = "h1" }: PriceTableProps) {
  return (
    <Heading
      label={label}
      type={type}
      className={`mb-0.5 bg-[#343434] text-center p-3.5 h5 sm:h1 ${className}`}
    />
  );
}

export default PriceTable;
