import Image from "next/image";
import React from "react";
import imageResizer, { imageLoader } from "utils/imageResizer";
import { Heading, Paragraph } from "@/components/elements/typography";

type MovieDetailCardType = {
  className?: string;
  thumbnailImage?: string;
};

function MovieDetailCard(props: MovieDetailCardType) {
  const {
    className,
    thumbnailImage = "https://www.urgoo.mn/Files/FilmPosterGraphic/HO00001106.jpg",
  } = props;
  return (
    <section className={`max-w-[30.125rem] flex text-center ${className}`}>
      <figure className="h-45 w-full">
        <Image
          src={thumbnailImage}
          width={322}
          height={480}
          loader={imageLoader}
          blurDataURL={imageResizer(thumbnailImage, 100, 100, 10)}
          placeholder="blur"
          quality={100}
          alt="thumbnail image"
        />
      </figure>
      <section className="ml-10 flex flex-col w-full text-left">
        <Paragraph type="p1" label="Үзвэрийн нэр:" className="mt-8" />
        <Heading type="h1" label="Black Adam" />
        <Paragraph type="p1" label="Огноо:" className="mt-8" />
        <Heading type="h1" label="2022.11.24" />
        <Paragraph type="p1" label="Цаг:" className="mt-8" />
        <Heading type="h1" label="15:30" />
      </section>
    </section>
  );
}

export default MovieDetailCard;
