import Image from "next/image";
import React from "react";
import imageResizer, { imageLoader } from "utils/imageResizer";
import Button from "@/components/elements/buttons";
import { Heading, Paragraph } from "@/components/elements/typography";

type MovieTicketCardType = {
  className?: string;
  thumbnailImage?: string;
  onOrder: () => void;
  times: string[];
};

function MovieTicketCard(props: MovieTicketCardType) {
  const {
    onOrder,
    className,
    thumbnailImage = "https://www.urgoo.mn/Files/FilmPosterGraphic/HO00001106.jpg",
    times,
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
      <section className="ml-10 flex flex-col">
        {times.map((time) => (
          <section key={time} className="mt-6">
            <Button key={time} onClick={onOrder} className="w-36">
              <Paragraph type="p1" label={time} color="white" />
            </Button>
          </section>
        ))}
      </section>
    </section>
  );
}

export default MovieTicketCard;
