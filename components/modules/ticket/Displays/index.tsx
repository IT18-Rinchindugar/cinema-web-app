import React, { useState } from "react";
import DisplayImage from "assets/images/display.png";
import TicketSeat from "../TicketSeat";
import Image from "next/image";

type DisplayType = {
  selectSeat: string[];
  onChange: (seatId: string) => void;
};

function Display(props: DisplayType) {
  const { selectSeat, onChange } = props;
  return (
    <section>
      <section className="flex justify-center w-full">
        <figure className="!w-[38rem]">
          <Image src={DisplayImage} width={608} alt="" />
        </figure>
      </section>
      <section className="mt-6">
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={1}
          cols={23}
          className="w-[68.75rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={2}
          cols={24}
          className="w-[68.75rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={3}
          cols={25}
          className="w-[68.75rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={4}
          cols={26}
          className="w-[68.75rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={5}
          cols={27}
          className="w-[68.75rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={7}
          cols={28}
          className="w-[68.75rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={8}
          cols={31}
          className="w-[73.063rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={9}
          cols={32}
          className="w-[73.063rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={10}
          cols={33}
          className="w-[73.063rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={11}
          cols={34}
          className="w-[75.313rem]"
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={12}
          cols={35}
          className="w-[75.313rem]"
        />
      </section>
    </section>
  );
}

export default Display;
