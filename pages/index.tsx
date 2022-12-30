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
import { useEffect, useState } from "react";
import uuid from "react-uuid";
import { getDeviceToken } from "context/movieSeatContext";
import { ArticleType } from "@/types/modules/article";
import { getArticles } from "api/articleClient";
import { useMinWidth } from "lib/hooks";
import { getSliders, SliderType } from "api/sliderClient";
import Loading from "@/components/elements/loading";

export default function Home() {
  const router = useRouter();
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const [sliders, setSliders] = useState<SliderType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const { sm } = useMinWidth();
  const { data: upcomingMovies } = useMoviesUpcoming();
  const { data: showingMovies } = useMoviesNowShowing();

  const fetch = async () => {
    await getArticles({ pagination: {} }).then((res) => setArticles(res.rows));
  };

  const fetchSlider = async () => {
    await getSliders()
      .then((res) => setSliders(res.rows))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    // Fetch Data
    setLoading(true);
    fetch();
    fetchSlider();
    const deviceToken = getDeviceToken();
    if (!deviceToken) {
      const generateToken = uuid();
      localStorage.setItem("deviceToken", generateToken);
    }
  }, []);

  if (loading) {
    return (
      <section className="flex justify-center -mt-20">
        <section className="w-40 sm:w-96">
          <Loading />
        </section>
      </section>
    );
  }

  return (
    <section>
      {sliders && sliders.length > 0 && <CarouselX sliders={sliders} />}
      <Container>
        <section className="w-full text-center sm:mt-11">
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
        <section className="mt-11 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-12">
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
          <section className="mt-11 w-full grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10 rounded-lg overflow-hidden">
            {articles &&
              articles.length > 0 &&
              articles.map((article) => (
                <ArticleLongCard
                  key={article.id}
                  thumbnailImage={article.image}
                  title={article.title}
                  onClick={() => router.push(`/articles/${article.id}`)}
                />
              ))}
          </section>
        </section>
        <section className="mt-11 w-full flex flex-col items-center justify-center">
          <section className="max-w-[29.188rem]">
            <Heading
              type="h3"
              label="Манай Facebook хуудсанд LIKE дарж нэгдээрэй"
              className="h5 sm:h3"
            />
          </section>
          <section className="w-[335px] sm:w-[442px] sm:mb-4">
            <iframe
              src={`https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D100066965771849&tabs=timeline&width=${
                !sm ? 335 : 442
              }&height=${
                !sm ? 290 : 442
              }&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=591617365263763`}
              width={!sm ? 335 : 442}
              height={!sm ? 290 : 442}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              className="w-full mt-4"
            ></iframe>
          </section>
        </section>
      </Container>
    </section>
  );
}
