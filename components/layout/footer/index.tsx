import React from "react";
import Container from "@/components/elements/container";
import { PhoneSquareAlt } from "@/components/elements/icons";
import { Heading, Paragraph } from "@/components/elements/typography";
import Colors from "constants/Colors";
import BrandLogo from "assets/images/brand.svg";

function Footer() {
  return (
    <footer className="mt-10">
      <Container>
        <section className="flex h-[4.5rem]">
          <div className="w-2/3 flex">
            <Heading
              label="Мэдээ, мэдээлэл"
              type="h4"
              color="white"
              className="uppercase hover:text-primary mr-10"
            />
            <Heading
              label="Бидний тухай"
              type="h4"
              color="white"
              className="uppercase hover:text-primary mr-10"
            />
            <Heading
              label="Холбоо барих"
              type="h4"
              color="white"
              className="uppercase hover:text-primary mr-10"
            />
          </div>
          <div className={`flex align-center justify-center w-1/3`}>
            <PhoneSquareAlt width={20} height={20} fill={Colors.white} />
            <Heading
              label="Лавлах утас: 88170102, 88126424"
              type="h4"
              color="white"
              className="uppercase hover:text-primary mr-10 ml-2"
            />
          </div>
        </section>
      </Container>
      <section className="w-full bg-[#000000] h-32 flex flex-col justify-center items-center">
        <Paragraph
          type="p3"
          label="&#169; 2022. Бүх эрх хуулиар хамгаалагдсан"
          color="grey"
          className="mb-4"
        />
        <BrandLogo />
      </section>
    </footer>
  );
}
export default Footer;
