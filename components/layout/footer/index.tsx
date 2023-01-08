import React from "react";
import Container from "@/components/elements/container";
import { PhoneSquareAlt } from "@/components/elements/icons";
import { Heading, Paragraph } from "@/components/elements/typography";
import Colors from "constants/Colors";
import BrandLogo from "assets/images/brand.svg";
import Link from "next/link";

function Footer() {
  const getYear = new Date();
  return (
    <footer className="mt-10">
      <Container>
        <section className="sm:flex h-[4.5rem]">
          <div className="w-full sm:w-2/3 flex justify-between sm:justify-start">
            <Link href="/articles">
              <Heading
                type="h4"
                label="Мэдээ, мэдээлэл"
                color="white"
                className="sm:uppercase hover:text-primary mr-4 sm:mr-10 leading-3 text-[12px] sm:h4"
              />
            </Link>
            <Link href="/about">
              <Heading
                label="Бидний тухай"
                type="h4"
                color="white"
                className="sm:uppercase hover:text-primary mr-4 sm:mr-10 leading-3 text-[12px] sm:h4"
              />
            </Link>
            <Link href="/contact">
              <Heading
                label="Холбоо барих"
                type="h4"
                color="white"
                className="sm:uppercase hover:text-primary mr-4 sm:mr-10 leading-3 text-[12px]  sm:h4"
              />
            </Link>
          </div>
          <div
            className={`flex w-full justify-center items-center sm:items-start sm:justify-end sm:w-1/3  mt-4 sm:mt-0`}
          >
            <section className="flex items-center">
              <PhoneSquareAlt width={20} height={20} fill={Colors.white} />
              <Heading
                label="Лавлах утас:"
                type="h4"
                color="white"
                className="uppercase hover:text-primary ml-2 leading-3 text-[12px] sm:h4"
              />
            </section>
            <Heading
              label="70533210, 70533060"
              type="h4"
              color="white"
              className="uppercase hover:text-primary ml-4 leading-3 text-[12px] sm:h4"
            />
          </div>
        </section>
      </Container>
      <section className="w-full bg-[#000000] h-32 flex flex-col justify-center items-center">
        <section className="flex">
          <Paragraph
            type="p3"
            label="&#169;"
            color="grey"
            className="mb-4 mr-1"
          />
          <Paragraph
            type="p3"
            label={`${getYear.getFullYear()}. Бүх эрх хуулиар хамгаалагдсан`}
            color="grey"
            className="mb-4"
          />
        </section>
        <BrandLogo />
      </section>
    </footer>
  );
}
export default Footer;
