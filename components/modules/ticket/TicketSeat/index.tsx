import React from "react";
import SeatNumberButton from "@/components/modules/ticket/buttons";

type TicketSeatType = {
  selectSeat: string[];
  className?: string;
  rowNumber: number;
  cols: number | number[];
  onSelectSeat: (seatId: string) => void;
};

function TicketSeat(props: TicketSeatType) {
  const { rowNumber, cols, onSelectSeat, className, selectSeat } = props;
  return (
    <section className={`mb-2.5 flex justify-end ${className}`}>
      {Array.isArray(cols)
        ? cols.map((col) => (
            <SeatNumberButton
              selected={selectSeat?.includes(`${rowNumber}${col + 1}`)}
              key={col}
              seatNumber={col + 1}
              onClick={() => onSelectSeat(`${rowNumber}${col + 1}`)}
            />
          ))
        : [...Array(cols)].map((_, col) => (
            <SeatNumberButton
              selected={selectSeat?.includes(`${rowNumber}${col + 1}`)}
              key={col}
              onClick={() => onSelectSeat(`${rowNumber}${col + 1}`)}
              seatNumber={col + 1}
            />
          ))}
    </section>
  );
}

export default TicketSeat;
