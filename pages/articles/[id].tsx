/* eslint-disable react-hooks/exhaustive-deps */
import ArticleCard from "@/components/elements/cards/ArticleCard";
import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import { ArticleDetailType, ArticleType } from "@/types/modules/article";
import { getArticleById, getArticles } from "api/articleClient";
import parse from "react-html-parser";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FacebookShareButton, FacebookIcon } from "next-share";
import Head from "next/head";

export const getServerSideProps = async (props: any) => {
  const { id } = props.query;
  return {
    props: { articleId: id },
  };
};

export default function ArticleDetail(props: any) {
  const { articleId } = props;
  const [loading, setLoading] = useState<boolean>(false);
  const [article, setArticle] = useState<ArticleDetailType | undefined>();
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const router = useRouter();

  const fetch = async () => {
    await getArticleById(articleId).then((res) => setArticle(res));
    await getArticles({
      query: { unlessId: articleId },
      pagination: {
        perPage: 3,
      },
    }).then((res) => setArticles(res.rows));
  };

  useEffect(() => {
    fetch();
  }, [articleId]);

  return (
    <section>
      <Head>
        <title>{article?.title}</title>
        <meta property="og:title" content={article?.title} key="title" />
      </Head>
      <Head>
        <meta property="og:title" content={article?.title} key="title" />
      </Head>
      <Head>
        <meta property="og:description" content={article?.title} key="Image" />
      </Head>
      <Head>
        <meta property="og:image" content={article?.image} key="Image" />
      </Head>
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
        <section className="mt-6 flex flex-col sm:flex-row">
          <section className="bg-[#343434] rounded-xl w-full sm:w-3/4 h-full mb-4 sm:mr-8">
            {article && (
              <section className="bg-[#343434] w-full rounded-xl p-4">
                <Heading
                  className="sm:mt-3 font-bold"
                  type="h3"
                  label={article.title}
                />
                <section className="w-full mt-4">
                  <Image
                    height={374}
                    width={1024}
                    className="rounded-xl h-[13.125rem] md:h-[28.75rem] max-h-96 object-cover"
                    src={article?.image || "/default.jpg"}
                    alt={""}
                  />
                </section>
                {article?.description && (
                  <Paragraph
                    className="mt-3"
                    type="p2"
                    label={article.description}
                  />
                )}
                <section className="parse-container">
                  {parse(article.content)}
                </section>
                <section className="w-full flex justify-end mt-2">
                  <FacebookShareButton
                    url={`${window.location.href}`}
                    quote={article.title}
                  >
                    <section className="flex items-center bg-[#4267B2] px-4 py-2 rounded">
                      <FacebookIcon size={32} round />
                      <Heading type="h3" label="Хуваалцах" className="ml-2" />
                    </section>
                  </FacebookShareButton>
                </section>
              </section>
            )}
          </section>
          <section className="sm:w-1/4 space-y-3">
            {articles.map((content) => (
              <ArticleCard
                key={content.id}
                onClick={() => router.push(`/articles/${content.id}`)}
                thumbnail={content?.image}
                title={content.title}
              />
            ))}
          </section>
        </section>
      </Container>
    </section>
  );
}
