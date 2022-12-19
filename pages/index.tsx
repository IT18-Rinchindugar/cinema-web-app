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

export default function Home() {
  const router = useRouter();
  const { data: upcomingMovies } = useMoviesUpcoming();
  const { data: showingMovies } = useMoviesNowShowing();
  return (
    <section>
      <CarouselX />
      <Container>
        <section className="w-full text-center">
          <Button className="core-lg w-[21.5rem]">
            <Heading label="МАНАЙ ТЕАТРТ" type="h3" color="white" />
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
        <section className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {showingMovies &&
            showingMovies.map((movie) => (
              <section
                className="flex justify-center items-center"
                key={movie.id}
              >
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
            <Button className="core-lg w-[21.5rem]">
              <Heading label="ТУН УДАХГҮЙ" type="h3" color="white" />
            </Button>
          </section>
          <section className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
            {upcomingMovies &&
              upcomingMovies.map((movie) => (
                <section
                  className="flex justify-center items-center"
                  key={movie.id}
                >
                  <MovieComingCoonCard
                    name={movie.name}
                    thumbnailImage="https://www.urgoo.mn/Files/FilmPosterGraphic/HO00001106.jpg"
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
            <Button className="core-lg w-[21.5rem]">
              <Heading label="ҮНЭ, УРАМШУУЛАЛ" type="h3" color="white" />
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
                <PriceTable label="Том хүн /16-с дээш нас/" className="px-6" />
                <PriceTable label="10,000₮" />
                <PriceTable label="12,000₮" />
              </section>
              <section>
                <PriceTable label="Хүүхэд /4-15 нас/" />
                <PriceTable label="5000₮" />
                <PriceTable label="7000₮" />
              </section>
            </section>
          </section>
        </section>
        {/* Article-section */}
        <section className="w-full mt-14">
          <section className="text-center">
            <Button className="core-lg w-[21.5rem]">
              <Heading label="МЭДЭЭ, МЭДЭЭЛЭЛ" type="h3" color="white" />
            </Button>
          </section>
          <section className="mt-11 w-full grid grid-cols-1 md:grid-cols-2 gap-10 rounded-lg overflow-hidden">
            <ArticleLongCard
              title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз"
              onClick={() => {}}
            />
            <ArticleLongCard
              title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз"
              onClick={() => {}}
            />
            <ArticleLongCard
              title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз"
              onClick={() => {}}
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
