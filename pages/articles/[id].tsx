/* eslint-disable react-hooks/exhaustive-deps */
import ArticleCard from "@/components/elements/cards/ArticleCard";
import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import { ArticleType } from "@/types/modules/article";
import { getArticleById, getArticles } from "api/articleClient";
import parse from "react-html-parser";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FacebookShareButton, FacebookIcon } from "next-share";
import { NextSeo } from "next-seo";

export const getServerSideProps = async (props: any) => {
  const { id } = props.query;
  const article = await getArticleById(id);

  return {
    props: { articleId: id, article },
  };
};

export default function ArticleDetail(props: any) {
  const { articleId, article } = props;
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const router = useRouter();

  const fetch = async () => {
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
      <NextSeo
        title={article?.title}
        description={article?.title}
        canonical={`https://umateatr.mn/articles/${articleId}`}
        openGraph={{
          url: `https://umateatr.mn/articles/${articleId}`,
          title: article?.title,
          description: article?.title,
          images: [
            {
              url: `${article?.image}?s=600x360&t=fill&q=100`,
              width: 600,
              height: 360,
              alt: article?.title,
            },
          ],
        }}
      />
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
                    url={`https://umateatr.mn/articles/${article?.id}`}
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
