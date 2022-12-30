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
  startTime: string;
  decription?: string;
};

function MovieTimeCard(props: MovieTimeCardType) {
  const {
    onOrder,
    className,
    times,
    title,
    thumbnailImage,
    startTime,
    decription,
  } = props;
  return (
    <section className="w-full flex justify-center ml-3">
      <section className={`sm:flex ${className}`}>
        <figure className="h-45 w-[332px]">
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
        </figure>
        <section className="sm:ml-4 md:flex">
          <section className="max-w-sm">
            <section className="mr-4 flex flex-col w-full">
              <Paragraph
                type="p1"
                label="Үзвэрийн нэр:"
                className="mt-4 md:mt-8"
              />
              <Heading type="h1" label={title || ""} className="mt-0.5 sm:h3" />
              <Paragraph type="p1" label="Огноо:" className="mt-4 sm:mt-8" />
              <Heading
                type="h1"
                label={moment(startTime).format("YYYY.MM.DD")}
              />
              {!!decription && (
                <Paragraph
                  type="p1"
                  label="Дэлгэрэнгүй:"
                  className="mt-4 sm:mt-8"
                />
              )}
              {!!decription && (
                <Paragraph className="mt-2" type="p3" label={decription} />
              )}
            </section>
          </section>
          <section className="mt-4 sm:mt-0 md:ml-14">
            <Paragraph type="p1" label="Үзвэрийн цагууд:" className="sm:mt-8" />
            <section className="flex flex-wrap gap-2">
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
      </section>
    </section>
  );
}

export default MovieTimeCard;
