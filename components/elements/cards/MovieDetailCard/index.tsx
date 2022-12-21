import Image from "next/image";
import React from "react";
import imageResizer, { imageLoader } from "utils/imageResizer";
import { Heading, Paragraph } from "@/components/elements/typography";
import moment from "moment";

type MovieDetailCardType = {
  name: string;
  startTime: string;
  className?: string;
  thumbnailImage?: string;
};

function MovieDetailCard(props: MovieDetailCardType) {
  const {
    name,
    startTime,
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
      <section className="ml-10 mr-4 flex flex-col w-full text-left">
        <Paragraph type="p1" label="Үзвэрийн нэр:" className="sm:mt-8" />
        <Heading type="h1" label={name} className="h mt-0.5 sm:h3" />
        <Paragraph type="p1" label="Огноо:" className="mt-8" />
        <Heading type="h1" label={moment(startTime).format("YYYY.MM.DD")} />
        <Paragraph type="p1" label="Цаг:" className="mt-8" />
        <Heading type="h1" label={moment(startTime).format("HH:mm")} />
      </section>
    </section>
  );
}

export default MovieDetailCard;
