export type LottieAnimationProps = {
  animationData: any;
  isClickToPauseDisabled?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  className?: string;
};

export const LottieAnimationDefaultProps = {
  isClickToPauseDisabled: true,
  loop: true,
  autoplay: true,
};
