import React from "react";
import Lottie from "react-lottie";

import {
  LottieAnimationDefaultProps,
  LottieAnimationProps,
} from "@/types/animations/Lottie";

function LottieAnimation(
  props: LottieAnimationProps & typeof LottieAnimationDefaultProps
) {
  const { animationData, className } = props;
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <section className="flex">
      <figure className={`h-60 w-60 ${className}`}>
        <Lottie
          {...{ props }}
          options={defaultOptions}
          isClickToPauseDisabled
        />
      </figure>
    </section>
  );
}

LottieAnimation.defaultProps = LottieAnimationDefaultProps;

export default LottieAnimation;
