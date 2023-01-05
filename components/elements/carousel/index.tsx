import React from "react";
import Image from "next/image";
import slide from "assets/images/slide01.jpg";
import { Carousel } from "react-responsive-carousel";
import { ArrowNext, ArrowPrev } from "@/components/elements/icons";
import { useMinWidth } from "lib/hooks";
import { SliderType } from "api/sliderClient";
import imageResizer, { imageLoader } from "utils/imageResizer";

type CarouselXType = {
  sliders: SliderType[];
};

function CarouselX({ sliders }: CarouselXType) {
  const { sm } = useMinWidth();

  return (
    <Carousel
      autoPlay
      infiniteLoop
      interval={4000}
      selectedItem={1}
      renderArrowPrev={(clickHandler, hasPrev) =>
        hasPrev && (
          <button
            className="absolute top-[40%] left-10 z-30"
            onClick={clickHandler}
          >
            <ArrowPrev
              width={!sm ? 25 : 36}
              height={!sm ? 40 : 60}
              fill="#fff"
              opacity={0.5}
            />
          </button>
        )
      }
      renderArrowNext={(clickHandler, hasNext) =>
        hasNext && (
          <button
            className="absolute top-[40%] right-10 z-30"
            onClick={clickHandler}
          >
            <section>
              <ArrowNext
                width={!sm ? 25 : 36}
                height={!sm ? 40 : 60}
                fill="#fff"
                opacity={0.5}
              />
            </section>
          </button>
        )
      }
      showIndicators={false}
      centerMode
      showStatus={false}
    >
      {sliders.map((slider) => (
        <div
          key={slider.id}
          className="mx-1 lg:mx-4 h-screen-30 lg:h-screen-80 overflow-hidden"
        >
          <Image
            className="h-screen-30 sm:h-screen-80 overflow-hidden"
            width={1456}
            height={766}
            src={slider?.image || slide}
            alt={""}
            loader={imageLoader}
            blurDataURL={imageResizer(slider?.image || "", 100, 100, 10)}
            placeholder="blur"
            quality={100}
          />
        </div>
      ))}
    </Carousel>
  );
}

export default CarouselX;
