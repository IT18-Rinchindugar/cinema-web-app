import Button from "@/components/elements/buttons";
import ArticleCard from "@/components/elements/cards/ArticleCard";
import Container from "@/components/elements/container";
import { Heading } from "@/components/elements/typography";
import { ArticleType } from "@/types/modules/article";
import { getArticles } from "api/articleClient";
import { useRouter } from "next/router";
import Pagination from "@/components/elements/pagination";
import { useEffect, useState } from "react";

export default function Article() {
  const [loading, setLoading] = useState(false);
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const [pagination, setPagination] = useState({
    totalPage: 0,
    perPage: 6,
    sort: ["createdAt", "DESC"],
  });
  const [activePage, setActivePage] = useState(0);

  const router = useRouter();
  const fetch = async (articlePage: number) => {
    setLoading(true);
    await getArticles({
      pagination: {
        ...pagination,
        page: articlePage,
      },
    })
      .then((res) => {
        setArticles(res.rows);
        setPagination({ ...pagination, totalPage: res.count });
      })
      .finally(() => setLoading(false));
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleActivePage = (page: number) => {
    scrollToTop();
    setActivePage(page);
    fetch(page);
  };

  useEffect(() => {
    fetch(0);
  }, []);
  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading
            type="h2"
            label="МЭДЭЭ, МЭДЭЭЛЭЛ"
            color="white"
            className="uppercase"
          />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 md:px-20">
          {loading && <div className="h-screen-80" />}
          {!loading &&
            articles.map((article) => (
              <ArticleCard
                key={article.id}
                thumbnail={article.image}
                title={article.title}
                onClick={() => router.push(`/articles/${article.id}`)}
              />
            ))}
        </section>
        <section className="my-10">
          <div className="flex items-center justify-center">
            <Pagination
              perPage={pagination.perPage}
              totalPage={pagination.totalPage || 0}
              activePage={activePage}
              setActivePage={handleActivePage}
            />
          </div>
        </section>
      </Container>
    </section>
  );
}
