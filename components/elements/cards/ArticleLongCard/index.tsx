import Image from "next/image";
import React from "react";
import imageResizer, { imageLoader } from "utils/imageResizer";
import Button from "@/components/elements/buttons";
import { Heading, Paragraph } from "@/components/elements/typography";
import { ArrowDroprightCircle } from "../../icons";
import Colors from "constants/Colors";

type ArticleLongCardType = {
  title: string;
  className?: string;
  thumbnailImage?: string;
  onClick: () => void;
};

const DEFAULT_IMG =
  "https://images.pexels.com/photos/9990965/pexels-photo-9990965.jpeg";

function ArticleLongCard(props: ArticleLongCardType) {
  const { onClick, title, className, thumbnailImage } = props;
  return (
    <section
      className={`flex !w-full justify-between bg-[#343434] p-2 sm:p-5 rounded-lg ${className}`}
    >
      <figure className="!min-w-[8.75rem] h-[101px] sm:h-auto md:!min-w-[12.75rem]">
        <Image
          src={thumbnailImage || DEFAULT_IMG}
          width={296}
          height={214}
          loader={imageLoader}
          blurDataURL={imageResizer(
            thumbnailImage || DEFAULT_IMG,
            100,
            100,
            10
          )}
          placeholder="blur"
          quality={100}
          alt="thumbnail image"
          className="rounded-lg w-[8.75rem] sm:w-[18.5rem] h-[6.375rem] sm:h-[12rem]"
        />
      </figure>
      <section className="sm:max-w-[20rem] flex flex-col pl-4">
        <Heading
          type="h2"
          label={title}
          color="white"
          className="mt-2 h-[4rem] sm:h-[8.5rem] overflow-hidden h5 sm:h2"
        />
        <section className="mt-2 w-full text-center">
          <Button onClick={onClick}>
            <Paragraph
              type="p3"
              label="Дэлгэрэнгүй"
              className="sm:p2"
              color="white"
            />
            <ArrowDroprightCircle
              className="ml-2"
              width={21}
              height={21}
              fill={Colors.white}
            />
          </Button>
        </section>
      </section>
    </section>
  );
}

export default ArticleLongCard;
