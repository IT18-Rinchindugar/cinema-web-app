import Image from "next/image";
import React from "react";
import imageResizer, { imageLoader } from "utils/imageResizer";
import Button from "@/components/elements/buttons";
import { Heading, Paragraph } from "@/components/elements/typography";

type MovieCardType = {
  name: string;
  className?: string;
  thumbnailImage?: string;
  onOrder: () => void;
};

function MovieCard(props: MovieCardType) {
  const {
    onOrder,
    name,
    className,
    thumbnailImage = "https://www.urgoo.mn/Files/FilmPosterGraphic/HO00001106.jpg",
  } = props;
  return (
    <section className={`max-w-[20.125rem] text-center ${className}`}>
      <figure className="h-45 w-45">
        <Image
          src={thumbnailImage}
          width={322}
          height={480}
          loader={imageLoader}
          blurDataURL={imageResizer(thumbnailImage, 100, 100, 10)}
          placeholder="blur"
          quality={100}
          alt="thumbnail image"
          onClick={onOrder}
          className="cursor-pointer"
        />
      </figure>
      <Heading label={name} color="white" className="mt-2 h5 sm:h2" />
      <Button onClick={onOrder} className="my-6 sm:!px-9 sm:!py-3">
        <Paragraph type="p2" label="Захиалах" color="white" />
      </Button>
    </section>
  );
}

export default MovieCard;
