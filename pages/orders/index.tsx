import Container from "@/components/elements/container";
import { Heading } from "@/components/elements/typography";

import movieData from "data/movie.json";
import MovieTimeCard from "@/components/elements/cards/MovieTimeCard";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();
  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Үзвэрийн цагаа сонгоно уу" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-12">
          {movieData.map((movie) => (
            <section
              className="flex justify-center items-center"
              key={movie.id}
            >
              <MovieTimeCard
                thumbnailImage={movie.thumbnailImage}
                onOrder={() => router.push("/ticket")}
                times={["15:30", "17:30", "18:00"]}
              />
            </section>
          ))}
        </section>
      </Container>
      <div className="h-10" />
    </section>
  );
}
