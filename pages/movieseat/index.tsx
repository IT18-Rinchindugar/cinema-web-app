import React, { useState } from "react";
import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import Display from "@/components/modules/ticket/Displays";
import LoogDisplay from "@/components/modules/ticket/Displays/Loog";
import Button from "@/components/elements/buttons";
import { useRouter } from "next/router";

function TicketNumber() {
  const available = 5;
  const [selectSeat, setSelectSeat] = useState<string[]>([]);
  const router = useRouter();

  const onChange = (seatId: string) => {
    const index = selectSeat.indexOf(seatId);
    if (index === -1) {
      if (selectSeat.length < available) {
        setSelectSeat([...selectSeat, seatId]);
      }
      return;
    }
    selectSeat.splice(index, 1);
    setSelectSeat([...selectSeat]);
  };

  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Суудлаа сонгоно уу" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="mt-11">
          <Display selectSeat={selectSeat} onChange={onChange} />
          <section className="mt-10 w-full flex flex-col items-center">
            <section className="bg-green w-28 rounded-2xl text-center">
              <Heading label="Лоож" type="h2" className="p-1" />
            </section>
            <section className="flex justify-center mt-4">
              <LoogDisplay selectSeat={selectSeat} onChange={onChange} />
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
          <section className="my-10">
            <Button
              onClick={() => router.push("/ticket")}
              className="w-44 red-lg"
            >
              <Paragraph label="Буцах" className="my-1" />
            </Button>
            <Button
              disabled={available !== selectSeat.length}
              bgColor={available !== selectSeat.length ? "grey" : "green"}
              onClick={() => router.push("/payment")}
              className="w-44 ml-8"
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
