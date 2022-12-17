import React from "react";
import DisplayImage from "assets/images/display.png";
import TicketSeat from "../../TicketSeat";
import Image from "next/image";

type DisplayType = {
  selectSeat: string[];
  onChange: (seatId: string) => void;
};

function LoogDisplay(props: DisplayType) {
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
          rowNumber={21}
          cols={24}
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={22}
          cols={24}
        />
        <TicketSeat
          selectSeat={selectSeat}
          onSelectSeat={onChange}
          rowNumber={23}
          cols={24}
        />
      </section>
    </section>
  );
}

export default LoogDisplay;
