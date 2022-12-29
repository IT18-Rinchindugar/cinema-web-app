import MovieTimeCard from "@/components/elements/cards/MovieTimeCard";
import Container from "@/components/elements/container";
import { Heading } from "@/components/elements/typography";
import { MovieSeatContext } from "context";
import { useMoviesById } from "hooks/movies";
import moment from "moment";
import { useRouter } from "next/router";
import React, { useContext } from "react";
import { useEffect } from "react";
import movieData from "../../data/movie.json";

export const getServerSideProps = async (props: any) => {
  const { id } = props.query;
  return {
    props: { movieId: id },
  };
};

function MovieDetail(props: any) {
  const { movieId } = props;
  const { onShowTime } = useContext(MovieSeatContext);
  const router = useRouter();
  const { data, loading } = useMoviesById(movieId);
  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="Үзвэрийн цагаа сонгоно уу" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        {data && (
          <section className="mt-11 h-screen-60">
            <section className="flex justify-center items-center" key={data.id}>
              <MovieTimeCard
                thumbnailImage={data?.poster}
                onOrder={(showtimeId: number) => {
                  onShowTime(showtimeId);
                  router.push("/ticket");
                }}
                times={data.showtimes}
                title={data.name}
              />
            </section>
          </section>
        )}
      </Container>
      <div className="h-10" />
    </section>
  );
}

export default MovieDetail;
