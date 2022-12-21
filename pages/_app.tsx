import "react-responsive-carousel/lib/styles/carousel.min.css";
import "../styles/globals.css";
import "../styles/custom.css";
import type { AppProps } from "next/app";
import Layout from "@/components/layout";
import { MovieSeatContextProvider } from "context/movieSeatContext";
import { PaymentProvider } from "context/paymentContext";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MovieSeatContextProvider>
      <PaymentProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </PaymentProvider>
    </MovieSeatContextProvider>
  );
}
