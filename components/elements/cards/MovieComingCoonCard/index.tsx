import Image from "next/image";
import React from "react";
import imageResizer, { imageLoader } from "utils/imageResizer";
import { Heading } from "@/components/elements/typography";

type MovieComingCoonCardType = {
  name: string;
  className?: string;
  thumbnailImage?: string;
  onOrder: () => void;
  startDate: string;
};

function MovieComingCoonCard(props: MovieComingCoonCardType) {
  const { onOrder, name, startDate, className, thumbnailImage } = props;
  return (
    <section className={`max-w-[20.125rem] text-center ${className}`}>
      <figure className="h-45 w-45">
        <Image
          src={thumbnailImage || "/default.jpg"}
          width={322}
          height={480}
          loader={imageLoader}
          blurDataURL={imageResizer(
            thumbnailImage || "/default.jpg",
            100,
            100,
            10
          )}
          placeholder="blur"
          quality={100}
          alt="thumbnail image"
          onClick={onOrder}
          className="cursor-pointer"
        />
      </figure>
      <Heading type="h2" label={name} color="white" className="mt-2 h5 sm:h2" />
      <Heading
        type="h2"
        label={`${startDate} - аас`}
        color="white"
        className="h5 sm:h2"
      />
    </section>
  );
}

export default MovieComingCoonCard;
