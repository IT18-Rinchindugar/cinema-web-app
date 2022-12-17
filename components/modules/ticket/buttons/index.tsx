import React, { useState } from "react";

type SeatNumberButtonType = {
  seatNumber: number;
  status?: SeatStatus;
  onClick: () => void;
  selected?: boolean;
  disabled?: boolean;
};

type SeatStatus = "empty" | "sell" | "buy";

function SeatNumberButton(props: SeatNumberButtonType) {
  const {
    seatNumber,
    status = "empty",
    onClick,
    selected = false,
    disabled,
  } = props;

  const bgColor = () => {
    switch (status) {
      case "sell":
        return "bg-primary border-none";
      default:
        "";
    }
  };

  return (
    <button
      className={`border text-white w-[1.625rem] h-[1.625rem] rounded-lg mr-2.5 ${bgColor()} ${
        selected && "bg-green border-none"
      }`}
      disabled={status === "sell" || disabled}
      onClick={onClick}
    >
      {seatNumber}
    </button>
  );
}

export default SeatNumberButton;
