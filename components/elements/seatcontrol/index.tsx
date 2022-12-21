import React from "react";
import { priceT } from "utils/commen";
import {
  LeftDroprightCircle,
  RightDroprightCircle,
} from "@/components/elements/icons";
import { Heading } from "@/components/elements/typography";

type SeatControlType = {
  title: string;
  price: string;
  count: number;
  totalCount: number;
  onChange: (count: number) => void;
  className?: string;
};

function SeatControl(props: SeatControlType) {
  const { count, onChange, title, price, className, totalCount } = props;
  return (
    <section className={`flex items-center justify-between ${className}`}>
      <Heading
        type="h1"
        label={title}
        color="white"
        className="mr-1 sm:mr-3.5 w-24 h3 sm:h1"
      />
      <section className="flex items-center justify-between">
        <button
          disabled={totalCount === 0 || count === 0}
          onClick={() => onChange(-1)}
        >
          <LeftDroprightCircle />
        </button>
        <div className="bg-green mx-3 sm:mx-6 w-14 py-0.5 text-center rounded-lg">
          <Heading type="h1" label={`${count}`} color="background" />
        </div>
        <button
          disabled={totalCount === 10 || count === 10}
          onClick={() => onChange(1)}
        >
          <RightDroprightCircle />
        </button>
      </section>
      <Heading
        type="h1"
        label={`${priceT(price)}₮`}
        color="white"
        className="w-24 ml-1 sm:ml-4 text-right h3 sm:h1"
      />
    </section>
  );
}

export default SeatControl;
