import Button from "@/components/elements/buttons";
import MovieCard from "@/components/elements/cards/MovieCard";
import MovieComingCoonCard from "@/components/elements/cards/MovieComingCoonCard";
import CarouselX from "@/components/elements/carousel";
import Container from "@/components/elements/container";
import { Heading } from "@/components/elements/typography";

import movieData from "data/movie.json";
import moment from "moment";

export default function Home() {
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
          <Heading type="h2" label="Өнөөдөр: 2022.12.10, Бямба" color="white" />
        </section>
        <section className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {movieData.map((movie) => (
            <section
              className="flex justify-center items-center"
              key={movie.id}
            >
              <MovieCard
                name={movie.name}
                thumbnailImage={movie.thumbnailImage}
                onOrder={() => {}}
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
            {movieData.slice(0, 4).map((movie) => (
              <section
                className="flex justify-center items-center"
                key={movie.id}
              >
                <MovieComingCoonCard
                  name={movie.name}
                  thumbnailImage={movie.thumbnailImage}
                  startDate={moment(movie.startDate).format("YYYY.MM.DD")}
                  onOrder={() => {}}
                />
              </section>
            ))}
          </section>
        </section>
      </Container>
    </section>
  );
}
