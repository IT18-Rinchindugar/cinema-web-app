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
    <section className={`max-w-[22rem] text-center ${className}`}>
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
          className="cursor-pointer h-[13.75rem] sm:h-[26rem] object-cover"
        />
      </figure>
      <Heading
        label={name}
        color="white"
        className={`mt-2 max-h-8 overflow-hidden ${
          name.length > 15 ? "text-xs sm:h4 sm:max-h-10" : "h5 sm:h2"
        }`}
      />
      <Button
        onClick={onOrder}
        className={`sm:!px-9 sm:!py-3 ${
          name.length > 15 ? "my-2 sm:my-2.5" : "my-5"
        }`}
      >
        <Paragraph type="p2" label="Захиалах" color="white" />
      </Button>
    </section>
  );
}

export default MovieCard;
