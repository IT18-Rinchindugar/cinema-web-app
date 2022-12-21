import React from "react";
import SeatNumberButton from "@/components/modules/ticket/buttons";
import { PriceAgeType, SeatDetailType } from "@/types/modules/movie";
import { useContext } from "react";
import { MovieSeatContext } from "context";

type SeatType = {
  age: PriceAgeType;
  seatId: string;
};

type TicketSeatType = {
  selectSeat: SeatType[];
  seats: SeatDetailType[];
  className?: string;
  onSelectSeat: (seatId: string) => void;
};

function TicketSeat(props: TicketSeatType) {
  const { data } = useContext(MovieSeatContext);
  const { onSelectSeat, className, seats, selectSeat } = props;
  return (
    <section
      className={`mb-2.5 w-full scroll-smooth flex justify-start ${className}`}
    >
      {seats &&
        seats.map((col) => (
          <SeatNumberButton
            selected={selectSeat.some((s) => s.seatId === col.id)}
            key={col.id}
            seatNumber={col.seatName}
            onClick={() => onSelectSeat(col.id)}
            className={`${!col.isAvailable && "invisible"}`}
            disabled={data?.bookedSeats?.some((c) => c.id === col.id)}
          />
        ))}
    </section>
  );
}

export default TicketSeat;
