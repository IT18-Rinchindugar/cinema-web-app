import Button from "@/components/elements/buttons";
import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import { MovieSeatContext } from "context";
import { getDeviceToken } from "context/movieSeatContext";
import { usePayment } from "context/paymentContext";
import Image from "next/image";
import { useRouter } from "next/router";
import { useContext, useState } from "react";
import io from "socket.io-client";

const WEB_SOCKET_URL = process.env.NEXT_PUBLIC_WEB_SOCKET_URL;

type StatusType = "PENDING" | "SUCCESS";
export default function Success() {
  const { clearData } = useContext(MovieSeatContext);
  const [status, setStatus] = useState<StatusType>("PENDING");
  const deviceToken = getDeviceToken();
  const url = WEB_SOCKET_URL || "ws://api.umateatr.mn/cinema";
  const socket = io(url, {
    reconnectionDelayMax: 10000,
  });

  // client-side
  socket.on("connect", () => {
    // join self device token room
    socket.emit("join", deviceToken);
  });

  socket.on("booking_paid", () => {
    clearData();
    localStorage.removeItem("deviceToken");
    setStatus("SUCCESS");
  });

  const router = useRouter();
  const { order } = usePayment();
  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Төлбөрийн мэдээлэл" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="sm:h-screen-60">
          {order && status === "PENDING" && (
            <section className="w-full mt-8 grid ml-5 grid-cols-1 md:grid-cols-2 lg:ml-14">
              <section className="text-left mb-5">
                <Heading type="h1" label="Хэрэглэгчийн нэр:" />
                <Paragraph type="p2" label={`${order.booking.username}`} />
                <Heading type="h1" label="Утасны дугаар:" className="mt-2" />
                <Paragraph type="p2" label={`${order.booking.phoneNumber}`} />
                <Heading type="h1" label="Имэйл хаяг:" className="mt-2" />
                <Paragraph type="p2" label={`${order.booking.email}`} />
                <Heading type="h1" label="Суудлын тоо:" className="mt-2" />
                <Paragraph
                  type="p2"
                  label={`${order.booking.bookingSeats.length} суудал`}
                />
                <Heading type="h1" label="Нийт дүн:" className="mt-2" />
                <Paragraph type="p2" label={`${order.payment.amount}`} />
              </section>
              <figure className="sm:mt-4">
                <Image
                  width={300}
                  height={300}
                  src={`data:image/jpeg;base64,${order.payment.response.qr_image}`}
                  className="object-cover"
                  alt={""}
                />
              </figure>
            </section>
          )}
          {status === "SUCCESS" && (
            <section className="flex flex-col justify-center items-center mt-10">
              <section className="w-60 h-60 rounded-full border-4 border-[#707070] flex justify-center items-center p-2 text-center">
                <Heading type="h1" label="Захиалга амжилттай" color="grey" />
              </section>
              {/* <div className=" w-1/3 mt-8 h-0.5 bg-grey rounded" />
              {order && (
                <section className="w-1/3 text-left mt-8">
                  <Heading type="h1" label="Хэрэглэгчийн нэр:" />
                  <Paragraph type="p2" label={`${order.booking.username}`} />
                  <Heading type="h1" label="Захиалсан суудал:" />
                  {order.booking.bookingSeats.map((a) => (
                    <Paragraph label={a.age} />
                  ))}
                </section>
              )} */}
              <section className="mt-6">
                <Button
                  onClick={() => router.push("/movies")}
                  className="w-40 red-lg"
                >
                  <Paragraph label="Буцах" className="my-1" />
                </Button>
              </section>
            </section>
          )}
        </section>
      </Container>
    </section>
  );
}
