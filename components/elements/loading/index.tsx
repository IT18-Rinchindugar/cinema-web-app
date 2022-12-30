import LottieAnimation from "animations/lottie";
import animationData from "assets/lotties/page-loading.json";

function Loading() {
  return (
    <section className="h-screen flex w-full justify-center items-center">
      <LottieAnimation animationData={animationData} />
    </section>
  );
}

export default Loading;
