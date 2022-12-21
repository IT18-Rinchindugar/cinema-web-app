import Button from "@/components/elements/buttons";
import MovieDetailCard from "@/components/elements/cards/MovieDetailCard";
import Container from "@/components/elements/container";
import SeatControl from "@/components/elements/seatcontrol";
import { Heading, Paragraph } from "@/components/elements/typography";
import { MovieSeatContext } from "context";
import { useRouter } from "next/router";
import React from "react";
import { useContext } from "react";
import { priceT } from "utils/commen";

function Ticket() {
  const {
    data,
    ticket,
    onChangeTicket,
    ticketTotalPrice,
    ticketCount,
    onChangeTicketCount,
    onChangeSeats,
  } = useContext(MovieSeatContext);
  const router = useRouter();
  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Үзвэрийн цагаа сонгоно уу" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="mt-11 lg:flex w-full justify-center">
          <MovieDetailCard
            name={data?.showtime?.movie?.name || ""}
            startTime={data?.showtime?.startTime || ""}
            thumbnailImage={data?.showtime.movie.poster}
          />
          <section className="max-w-[30.125rem] mt-4 sm:mt-0">
            {data?.showtime.prices.map((price) => {
              const ADULT_COUNT =
                (ticket && ticket[price.floorNumber]?.ADULT) || 0;
              const CHILD_COUNT =
                (ticket && ticket[price.floorNumber]?.CHILD) || 0;
              return (
                <>
                  <Heading label={price.floorName} type="h1" />
                  <SeatControl
                    title="Том хүн"
                    totalCount={ticketCount}
                    price={`${price.ADULT}`}
                    count={ADULT_COUNT}
                    onChange={(c: number) => {
                      onChangeTicketCount(c);
                      onChangeTicket(
                        price.floorNumber,
                        "ADULT",
                        ADULT_COUNT + c,
                        price.ADULT
                      );
                    }}
                    className="mt-4"
                  />
                  <SeatControl
                    title="Хүүхэд"
                    price={`${price.CHILD}`}
                    totalCount={ticketCount}
                    count={CHILD_COUNT}
                    onChange={(c: number) => {
                      onChangeTicketCount(c);
                      onChangeTicket(
                        price.floorNumber,
                        "CHILD",
                        CHILD_COUNT + c,
                        price.CHILD
                      );
                    }}
                    className="mt-4"
                  />
                  <div className="h-0.5 w-full bg-grey my-5 rounded" />
                </>
              );
            })}
            <section className="mb-10">
              <section className="flex justify-between">
                <Heading
                  type="h1"
                  label="Нийт үнэ:"
                  color="white"
                  className="w-26"
                />
                <Heading
                  type="h1"
                  label={`${priceT(`${ticketTotalPrice}`)}₮`}
                  color="white"
                  className="w-24 text-right"
                />
              </section>
              <section className="mt-10 flex justify-between">
                <Button
                  onClick={() =>
                    router.push(`/movies/${data?.showtime.movie.id}`)
                  }
                  className="w-44 red-lg mr-4"
                >
                  <Paragraph label="Буцах" className="my-1" />
                </Button>
                <Button
                  onClick={() => {
                    onChangeSeats([]);
                    router.push("/movieseat");
                  }}
                  className="w-44"
                  disabled={ticketCount === 0}
                  bgColor={ticketCount === 0 ? "grey" : "green"}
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
