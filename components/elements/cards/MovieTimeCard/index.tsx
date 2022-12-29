import Image from "next/image";
import React from "react";
import imageResizer, { imageLoader } from "utils/imageResizer";
import Button from "@/components/elements/buttons";
import { Heading, Paragraph } from "@/components/elements/typography";
import { ShowTimeType } from "@/types/modules/movie";
import moment from "moment";

type MovieTimeCardType = {
  className?: string;
  thumbnailImage?: string;
  onOrder: (showtimeId: number) => void;
  times: ShowTimeType[];
  title?: string;
};

function MovieTimeCard(props: MovieTimeCardType) {
  const { onOrder, className, times, title, thumbnailImage } = props;
  return (
    <section className="max-w-[30.125rem]">
      <section className={`flex text-center ${className}`}>
        <figure className="h-45 w-full">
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
          />
          {!!title && (
            <Heading
              label={title}
              type="h3"
              color="white"
              className="mt-4 h5 sm:h3"
            />
          )}
        </figure>
        <section className="ml-10 flex flex-col">
          {times &&
            times.map((time) => (
              <section key={time.id} className="mt-6">
                <Button
                  key={time.id}
                  onClick={() => onOrder(time.id)}
                  className="w-36"
                >
                  <Paragraph
                    type="p1"
                    label={moment(time.startTime).format("hh:mm")}
                    color="white"
                  />
                </Button>
              </section>
            ))}
        </section>
      </section>
    </section>
  );
}

export default MovieTimeCard;
