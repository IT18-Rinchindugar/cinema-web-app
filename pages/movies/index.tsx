import Container from "@/components/elements/container";
import { Heading } from "@/components/elements/typography";
import { useRouter } from "next/router";
import { useMoviesNowShowing } from "hooks/movies";
import MovieCard from "@/components/elements/cards/MovieCard";

export default function Home() {
  const router = useRouter();
  const { data } = useMoviesNowShowing();
  return (
    <section className={`${data && data?.length < 5 && "h-screen-60"}`}>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Үзвэрийн цагаа сонгоно уу" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-12">
          {data &&
            data.map((movie) => (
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
      </Container>
      <div className="h-10" />
    </section>
  );
}
