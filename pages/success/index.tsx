import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import { usePayment } from "context/paymentContext";
import Image from "next/image";
import { useRouter } from "next/router";
import { priceT } from "utils/commen";

export default function Success() {
  const router = useRouter();
  const { order } = usePayment();
  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Төлбөрийн мэдээлэл" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section>
          {order && (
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
        </section>
      </Container>
    </section>
  );
}
