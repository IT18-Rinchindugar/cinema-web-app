import React from "react";
import DisplayImage from "assets/images/display.png";
import TicketSeat from "../TicketSeat";
import Image from "next/image";
import { PriceAgeType, SeatDetailType } from "@/types/modules/movie";
import { Heading } from "@/components/elements/typography";
type SeatType = {
  age: PriceAgeType;
  seatId: string;
};

type DisplayType = {
  seats: SeatDetailType[][];
  selectSeat: SeatType[];
  onChange: (seatId: string) => void;
};

function Display(props: DisplayType) {
  const { selectSeat, onChange, seats } = props;
  return (
    <section className="w-full">
      <section className="mt-6 overflow-auto">
        <section className="w-full flex ml-[23rem]">
          <Heading
            type="h3"
            label="Эгнээ"
            className="absolute left-3"
            color="green"
          />
          <section className="flex justify-center mb-6">
            <figure className="!w-[38rem]">
              <Image src={DisplayImage} width={608} alt="" />
            </figure>
          </section>
        </section>
        {seats &&
          seats.map((seat, index) => (
            <TicketSeat
              selectSeat={selectSeat}
              key={index}
              rowNum={index + 1}
              onSelectSeat={onChange}
              seats={seat}
              className="w-[68.75rem]"
            />
          ))}
      </section>
    </section>
  );
}

export default Display;
