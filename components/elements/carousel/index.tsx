import React from "react";
import Image from "next/image";
import slide from "assets/images/slide01.jpg";
import { Carousel } from "react-responsive-carousel";
import { ArrowNext, ArrowPrev } from "@/components/elements/icons";
import { useMinWidth } from "lib/hooks";

function CarouselX() {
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
            className="absolute top-[40%] left-10 z-50"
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
            className="absolute top-[40%] right-10 z-50"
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
      <div className="mx-1 lg:mx-4 h-[14rem] lg:h-full">
        <Image className="h-full" src={slide} alt={""} />
      </div>
      <div className="mx-1 lg:mx-2 h-[14rem] lg:h-full">
        <Image className="h-full" src={slide} alt={""} />
      </div>
      <div className="mx-1 lg:mx-4 h-[14rem] lg:h-full">
        <Image className="h-full" src={slide} alt={""} />
      </div>
    </Carousel>
  );
}

export default CarouselX;
