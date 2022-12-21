import React, { useState } from "react";

type SeatNumberButtonType = {
  seatNumber: string;
  onClick: () => void;
  selected?: boolean;
  disabled?: boolean;
  className?: string;
};

function SeatNumberButton(props: SeatNumberButtonType) {
  const {
    seatNumber,
    onClick,
    selected = false,
    disabled = false,
    className,
  } = props;

  return (
    <section>
      <button
        className={`border text-white !w-[1.625rem] !h-[1.625rem] rounded-lg mr-2.5 ${
          disabled && "bg-primary border-none"
        } ${selected && "bg-green border-none"} ${className}`}
        disabled={disabled}
        onClick={onClick}
      >
        {seatNumber}
      </button>
    </section>
  );
}

export default SeatNumberButton;
