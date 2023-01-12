import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import { useRouter } from "next/router";
import React from "react";
import Qpay from "assets/images/Qpay.png";
import Image from "next/image";
import Button from "@/components/elements/buttons";
import styles from "./payment.module.css";
import { Formik } from "formik";
import * as Yup from "yup";
import { postBooking } from "api/movieClient";
import { useContext } from "react";
import { MovieSeatContext } from "context";
import { priceT } from "utils/commen";
import { usePayment } from "context/paymentContext";

function Payment() {
  const router = useRouter();
  const { selectSeats, data, onLoading, ticketTotalPrice, clearData } =
    useContext(MovieSeatContext);
  const { onBooking } = usePayment();

  const onSubmit = async (values: any) => {
    if (data?.showtime?.id) {
      onLoading(true);
      await postBooking(data.showtime.id, selectSeats, values)
        .then((res) => {
          onBooking(res);
          clearData();
          router.push("/success");
        })
        .finally(() => onLoading(false));
      return;
    }
    return router.push("/movies");
  };

  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading
            type="h2"
            label="Мэдээллээ бөглөөд төлбөрийн хэрэгслээ сонгоно уу"
            color="white"
          />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <Formik
          initialValues={{ username: "", phoneNumber: "" }}
          validationSchema={Yup.object({
            username: Yup.string()
              .min(2, "Хэтэрхий богино нэр байна")
              .required("Та нэр ээ заавал оруулна уу"),
            phoneNumber: Yup.string()
              .min(8, "Утасны дугаар буруу байна")
              .required("Утасны дугаараа оруулна уу"),
            // email: Yup.string()
            //   .email("И-мэйл буруу байна")
            //   .required("Имэйл хаягаа оруулна уу"),
          })}
          onSubmit={onSubmit}
        >
          {({ values, errors, touched, handleChange, handleSubmit }) => (
            <form onSubmit={handleSubmit}>
              <section className="mt-11 flex flex-col lg:flex-row lg:h-screen-60 w-full justify-center items-center">
                <section className="max-w-[30.125rem]">
                  <section className={styles.inputContainer}>
                    <label className="text-white">Таны нэр:</label>
                    <input
                      type="text"
                      name="username"
                      className={styles.inputStyle}
                      value={values.username}
                      onChange={handleChange}
                    />
                    {errors.username && touched.username && (
                      <Paragraph
                        type="p3"
                        label={errors.username}
                        color="primary"
                        className="mt-2 font-light"
                      />
                    )}
                  </section>
                  <section className={styles.inputContainer}>
                    <label className="text-white">Утас:</label>
                    <input
                      type="number"
                      name="phoneNumber"
                      value={values.phoneNumber}
                      className={styles.inputStyle}
                      onChange={handleChange}
                    />
                    {errors.phoneNumber && touched.phoneNumber && (
                      <Paragraph
                        type="p3"
                        label={errors.phoneNumber}
                        color="primary"
                        className="mt-2 font-light"
                      />
                    )}
                  </section>
                  {/* <section className={styles.inputContainer}>
                    <label className="text-white">И-мэйл:</label>
                    <input
                      type="email"
                      name="email"
                      value={values.email}
                      className={styles.inputStyle}
                      onChange={handleChange}
                    />
                    {errors.email && touched.email && (
                      <Paragraph
                        type="p3"
                        label={errors.email}
                        color="primary"
                        className="mt-2 font-light"
                      />
                    )}
                  </section> */}
                </section>
                <div className="w-0.5 h-2/4 mt-8 mx-16 bg-grey rounded" />
                <section className="flex flex-col pt-8 items-center">
                  <Image src={Qpay} width={180} height={60} alt="" />
                  <section className="w-full flex flex-col justify-center items-center text-center mt-8">
                    <Heading label="Нийт дүн" />
                    <div className="h-0.5 w-3/4 mx-4 my-4 bg-grey rounded" />
                    <Heading label={`${priceT(`${ticketTotalPrice}`)}₮`} />
                  </section>
                  <section className="mt-10 flex justify-between">
                    <Button
                      onClick={() => router.push("/movieseat")}
                      className="w-40 red-lg"
                    >
                      <Paragraph label="Буцах" className="my-1" />
                    </Button>
                    <Button type="submit" className="w-40 ml-4">
                      <Paragraph label="Үргэлжлүүлэх" className="my-1" />
                    </Button>
                  </section>
                </section>
              </section>
            </form>
          )}
        </Formik>
      </Container>
    </section>
  );
}

export default Payment;
