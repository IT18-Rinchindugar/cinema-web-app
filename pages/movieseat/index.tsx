import React, { useContext } from "react";
import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import Display from "@/components/modules/ticket/Displays";
import Button from "@/components/elements/buttons";
import { useRouter } from "next/router";
import { MovieSeatContext } from "context";
import LoogDisplay from "@/components/modules/ticket/Displays/Loog";
function TicketNumber() {
  const { ticket, data, ticketCount, selectSeats, onChangeSeats } =
    useContext(MovieSeatContext);

  const router = useRouter();
  const onChange = (type: string, seatId: string) => {
    if (ticket[type]?.ADULT) {
      var filtered = selectSeats.filter(function (d) {
        return d.age === "ADULT" && d.type === type;
      });
      let isSeat = selectSeats.findIndex((seat) => seat.seatId === seatId);

      if (filtered.length !== (ticket[type].ADULT || 0) || isSeat !== -1) {
        if (isSeat !== -1) {
          selectSeats.splice(isSeat, 1);
          onChangeSeats([...selectSeats]);
          return;
        }
        onChangeSeats([...selectSeats, { age: "ADULT", seatId, type }]);
        return;
      }
    }

    if (ticket[type]?.CHILD) {
      var filtered = selectSeats.filter(function (d) {
        return d.age === "CHILD" && d.type === type;
      });
      let isSeat = selectSeats.findIndex((seat) => seat.seatId === seatId);

      if (filtered.length !== (ticket[type].CHILD || 0) || isSeat !== -1) {
        if (isSeat !== -1) {
          selectSeats.splice(isSeat, 1);
          onChangeSeats([...selectSeats]);
          return;
        }
        onChangeSeats([...selectSeats, { age: "CHILD", seatId, type }]);
        return;
      }
    }
  };

  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Суудлаа сонгоно уу" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="mt-11">
          {data?.seats && (
            <Display
              selectSeat={selectSeats}
              seats={data?.seats.Энгийн}
              onChange={(seatId) => onChange("normal", seatId)}
            />
          )}
          <section className="mt-10 w-full flex flex-col items-center">
            <section className="bg-green w-28 rounded-2xl text-center">
              <Heading label="Лоож" type="h2" className="p-1" />
            </section>
            <section className="w-full mt-4">
              {data?.seats?.Лоож && data?.seats?.Лоож.length > 0 && (
                <LoogDisplay
                  selectSeat={selectSeats}
                  seats={data?.seats?.Лоож || []}
                  onChange={(seatId) => onChange("lodge", seatId)}
                />
              )}
            </section>
          </section>
        </section>
        <section className="w-full mt-8 flex flex-col items-center">
          <section className="flex">
            <section className="max-w-[6rem] text-center">
              <button
                className="border text-white w-[1.625rem] h-[1.625rem] rounded-lg mr-2.5"
                disabled
              />
              <Paragraph type="p3" label="Сул суудал" />
            </section>
            <section className="max-w-[6rem] text-center">
              <button
                className="bg-green text-white w-[1.625rem] h-[1.625rem] rounded-lg mr-2.5"
                disabled
              />
              <Paragraph type="p3" label="Таны сонголт" />
            </section>
            <section className="max-w-[6rem] text-center">
              <button
                className="text-white w-[1.625rem] h-[1.625rem] rounded-lg mr-2.5 bg-primary"
                disabled
              />
              <Paragraph type="p3" label="Зарагдсан суудал" />
            </section>
          </section>
          <section className="mt-6 flex">
            {ticket &&
              Object.keys(ticket).map((t, index) => (
                <section
                  key={index}
                  className="p-4 border mr-5 rounded border-color-1"
                >
                  <Heading
                    label={t === "normal" ? " Энгийн" : "Лоож"}
                    className="mb-1"
                  />
                  <Paragraph
                    label={`Том хүн: ${ticket[t]?.ADULT || 0} суудал`}
                  />
                  <Paragraph
                    label={`Хүүхэд: ${ticket[t]?.CHILD || 0} суудал`}
                  />
                </section>
              ))}
          </section>
          <section className="my-10 mx-10 flex">
            <Button
              onClick={() => router.push("/ticket")}
              className="w-40 red-lg mr-4 sm:mr-8"
            >
              <Paragraph label="Буцах" className="my-1" />
            </Button>
            <Button
              disabled={ticketCount !== selectSeats.length}
              bgColor={ticketCount !== selectSeats.length ? "grey" : "green"}
              onClick={() => {
                router.push("/payment");
              }}
              className="w-40"
            >
              <Paragraph label="Үргэлжлүүлэх" className="my-1" />
            </Button>
          </section>
        </section>
      </Container>
    </section>
  );
}

export default TicketNumber;
