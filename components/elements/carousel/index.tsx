import React from "react";
import Image from "next/image";
import slide from "assets/images/slide01.jpg";
import { Carousel } from "react-responsive-carousel";
import { ArrowNext, ArrowPrev } from "@/components/elements/icons";

function CarouselX() {
  return (
    <Carousel
      selectedItem={1}
      renderArrowPrev={(clickHandler, hasPrev) =>
        hasPrev && (
          <button
            className="absolute top-[40%] left-10 z-50"
            onClick={clickHandler}
          >
            <ArrowPrev width={36} height={60} fill="#fff" opacity={0.5} />
          </button>
        )
      }
      renderArrowNext={(clickHandler, hasNext) =>
        hasNext && (
          <button
            className="absolute top-[40%] right-10 z-50"
            onClick={clickHandler}
          >
            <ArrowNext width={36} height={60} fill="#fff" opacity={0.5} />
          </button>
        )
      }
      showIndicators={false}
      centerMode
      showStatus={false}
    >
      <div className="mr-4 h-full">
        <Image src={slide} alt={""} />
      </div>
      <div className="mx-4 h-full">
        <Image className="h-full" src={slide} alt={""} />
      </div>
      <div className="ml-4 h-full">
        <Image src={slide} alt={""} />
      </div>
    </Carousel>
  );
}

export default CarouselX;
