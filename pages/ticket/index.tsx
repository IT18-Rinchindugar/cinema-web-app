import Button from "@/components/elements/buttons";
import MovieDetailCard from "@/components/elements/cards/MovieDetailCard";
import Container from "@/components/elements/container";
import {
  LeftDroprightCircle,
  RightDroprightCircle,
} from "@/components/elements/icons";
import { Heading, Paragraph } from "@/components/elements/typography";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { priceT } from "utils/commen";

type CountControlType = {
  title: string;
  price: string;
  count: number;
  totalCount: number;
  onChange: (count: number) => void;
  className?: string;
};

function CountControl(props: CountControlType) {
  const { count, onChange, title, price, className, totalCount } = props;
  return (
    <section className={`flex items-center justify-between ${className}`}>
      <Heading type="h1" label={title} color="white" className="mr-3.5 w-24" />
      <section className="flex items-center justify-between">
        <button
          disabled={totalCount === 0 || count === 0}
          onClick={() => onChange(-1)}
        >
          <LeftDroprightCircle />
        </button>
        <div className="bg-green mx-6 w-14 py-0.5 text-center rounded-lg">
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
        className="w-24 ml-4 text-right"
      />
    </section>
  );
}

function Ticket() {
  const router = useRouter();
  const [ticketCount, setTicketCount] = useState<number>(0);
  const [personCount, setPersonCount] = useState<number>(0);
  const [childCount, setChildCount] = useState<number>(0);

  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Үзвэрийн цагаа сонгоно уу" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="mt-11 h-screen-80 lg:flex lg:h-screen-60 w-full justify-center">
          <MovieDetailCard />
          <section className="mt-8 max-w-[30.125rem]">
            <CountControl
              title="Том хүн"
              totalCount={ticketCount}
              price="15000"
              count={personCount}
              onChange={(c: number) => {
                setTicketCount((prev) => prev + c);
                setPersonCount((prev) => prev + c);
              }}
            />
            <CountControl
              title="Хүүхэд"
              price="7000"
              totalCount={ticketCount}
              count={childCount}
              onChange={(c: number) => {
                setTicketCount((prev) => prev + c);
                setChildCount((prev) => prev + c);
              }}
              className="mt-4"
            />
            <div className="h-0.5 w-full bg-grey my-5 rounded" />
            <section>
              <section className="flex justify-between">
                <Heading
                  type="h1"
                  label="Нийт үнэ:"
                  color="white"
                  className="w-26"
                />
                <Heading
                  type="h1"
                  label={`${priceT(
                    `${childCount * 7000 + personCount * 15000}`
                  )}₮`}
                  color="white"
                  className="w-24 text-right"
                />
              </section>
              <section className="mt-10 flex justify-between">
                <Button
                  onClick={() => router.push("/orders")}
                  className="w-44 red-lg"
                >
                  <Paragraph label="Буцах" className="my-1" />
                </Button>
                <Button
                  onClick={() => router.push("/ticket-number")}
                  className="w-44"
                >
                  <Paragraph label="Үргэлжлүүлэх" className="my-1" />
                </Button>
              </section>
            </section>
          </section>
        </section>
      </Container>
    </section>
  );
}

export default Ticket;
