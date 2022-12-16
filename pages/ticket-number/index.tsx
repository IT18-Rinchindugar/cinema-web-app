import Container from "@/components/elements/container";
import { Heading } from "@/components/elements/typography";
import React from "react";

function TicketNumber() {
  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Суудлаа сонгоно уу" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="mt-11 h-screen-80"></section>
      </Container>
    </section>
  );
}

export default TicketNumber;
