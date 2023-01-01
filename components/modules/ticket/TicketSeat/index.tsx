import React from "react";
import SeatNumberButton from "@/components/modules/ticket/buttons";
import { PriceAgeType, SeatDetailType } from "@/types/modules/movie";
import { useContext } from "react";
import { MovieSeatContext } from "context";
import { Heading } from "@/components/elements/typography";

type SeatType = {
  age: PriceAgeType;
  seatId: string;
};

type TicketSeatType = {
  selectSeat: SeatType[];
  seats: SeatDetailType[];
  rowNum: number;
  className?: string;
  onSelectSeat: (seatId: string) => void;
};

function TicketSeat(props: TicketSeatType) {
  const { data } = useContext(MovieSeatContext);
  const { onSelectSeat, className, seats, selectSeat, rowNum } = props;
  return (
    <section>
      <section className="absolute bg-background w-8 h-8">
        <Heading
          type="h3"
          color="green"
          label={`${rowNum}-`}
          className="relative"
        />
      </section>
      <section
        className={`mb-2.5 w-full scroll-smooth flex justify-start pl-8 ${className}`}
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
    </section>
  );
}

export default TicketSeat;
