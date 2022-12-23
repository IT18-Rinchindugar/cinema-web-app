import Button from "@/components/elements/buttons";
import MovieCard from "@/components/elements/cards/MovieCard";
import MovieComingCoonCard from "@/components/elements/cards/MovieComingCoonCard";
import ArticleLongCard from "@/components/elements/cards/ArticleLongCard";
import CarouselX from "@/components/elements/carousel";
import Container from "@/components/elements/container";
import PriceTable from "@/components/elements/table/PriceTable";
import { Heading } from "@/components/elements/typography";
import moment from "moment";
import { useMoviesNowShowing, useMoviesUpcoming } from "hooks/movies";
import { useRouter } from "next/router";
import "moment/locale/mn";
import { useEffect } from "react";
import uuid from "react-uuid";
import { getDeviceToken } from "context/movieSeatContext";

export default function Home() {
  const router = useRouter();
  const { data: upcomingMovies } = useMoviesUpcoming();
  const { data: showingMovies } = useMoviesNowShowing();

  useEffect(() => {
    const deviceToken = getDeviceToken();
    if (!deviceToken) {
      const generateToken = uuid();
      localStorage.setItem("deviceToken", generateToken);
    }
  }, []);

  return (
    <section>
      <CarouselX />
      <Container>
        <section className="w-full text-center">
          <Button className="core-lg sm:w-[21.5rem]">
            <Heading
              label="МАНАЙ ТЕАТРТ"
              type="h3"
              className="px-2"
              color="white"
            />
          </Button>
        </section>
        <section className="mt-6">
          <Heading
            type="h2"
            label={`Өнөөдөр: ${moment().format(
              "YYYY.MM.DD"
            )},  ${moment().format("dddd")}`}
            color="white"
          />
        </section>
        <section className="mt-11 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {showingMovies &&
            showingMovies.map((movie) => (
              <section key={movie.id}>
                <MovieCard
                  name={movie.name}
                  thumbnailImage={movie.poster}
                  onOrder={() => router.push(`/movies/${movie.id}`)}
                />
              </section>
            ))}
        </section>
        <section className="w-full mt-14">
          <section className="text-center">
            <Button className="core-lg sm:w-[21.5rem]">
              <Heading
                label="ТУН УДАХГҮЙ"
                type="h3"
                className="px-2"
                color="white"
              />
            </Button>
          </section>
          <section className="mt-11 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
            {upcomingMovies &&
              upcomingMovies.map((movie) => (
                <section className="flex" key={movie.id}>
                  <MovieComingCoonCard
                    name={movie.name}
                    thumbnailImage={movie.poster}
                    startDate={moment(movie.releaseDate).format("YYYY.MM.DD")}
                    onOrder={() => router.push(`/movies/${movie.id}`)}
                  />
                </section>
              ))}
          </section>
        </section>
        {/* price-section */}
        <section className="w-full mt-14">
          <section className="text-center">
            <Button className="core-lg sm:w-[21.5rem]">
              <Heading
                label="ҮНЭ, УРАМШУУЛАЛ"
                type="h3"
                className="px-2"
                color="white"
              />
            </Button>
          </section>
          <section className="mt-11 w-full flex justify-center">
            <section className="grid grid-cols-3 gap-0.5 rounded-lg overflow-hidden">
              <section>
                <PriceTable label="Төрөл" />
                <PriceTable type="h1" label="Энгийн" />
                <PriceTable label="Лоож" />
              </section>
              <section>
                <PriceTable
                  label="Том хүн /16-с дээш нас/"
                  className="px-6 !p-1 sm:!h3 sm:!p-[0.8rem] md:!h1 md:!p-3.5"
                />
                <PriceTable label="10,000₮" />
                <PriceTable label="12,000₮" />
              </section>
              <section>
                <PriceTable
                  label="Хүүхэд /4-15 нас/"
                  className="!p-1 sm:!p-3.5"
                />
                <PriceTable label="5000₮" />
                <PriceTable label="7000₮" />
              </section>
            </section>
          </section>
        </section>
        {/* Article-section */}
        <section className="w-full mt-14">
          <section className="text-center">
            <Button className="core-lg sm:w-[21.5rem]">
              <Heading
                label="МЭДЭЭ, МЭДЭЭЛЭЛ"
                className="px-2"
                type="h3"
                color="white"
              />
            </Button>
          </section>
          <section className="mt-11 w-full grid grid-cols-1 md:grid-cols-2 gap-10 rounded-lg overflow-hidden">
            <ArticleLongCard
              thumbnailImage="https://tengis.mn/media/tengisnew/content/2017%20onii%20kino/japan_film_festival/Japan_image01.jpg"
              title="Япон улс нь далайгаар хүрээлэгдсэн арал улс гэдгийг бид бүхэн мэддэг билээ. Японы газар нутгийн 75% нь уулархаг бүс нутаг ..."
              onClick={() => router.push("/articles/1")}
            />
            <ArticleLongCard
              thumbnailImage="https://tengis.mn/media/tengisnew/content/UBF-2015_NEW/Media-1.jpg"
              title='Улаанбаатар-2015" Олон улсын кино наадам 10-р сарын 07-11 ны хооронд ТЭНГИС кино театрт зохион байгуулагдах гэж байна'
              onClick={() => router.push("/articles/1")}
            />
            <ArticleLongCard
              thumbnailImage="https://tengis.mn/media/tengisnew/content/medeelel%20zurag/jessabelle1.jpg"
              title="Хүүхэд насаа өнгөрөөсөн гэртээ Жеззабелле бүсгүй аймшигт машины ослын дараагаар ирнэ. Луйзана дахь гэрт нь харин"
              onClick={() => router.push("/articles/1")}
            />
          </section>
        </section>
      </Container>
      <div className="h-10" />
      {/* <section>
        <FacebookEmbed
          url="https://www.facebook.com/andrewismusic/posts/451971596293956"
          width={550}
        />
      </section> */}
    </section>
  );
}
