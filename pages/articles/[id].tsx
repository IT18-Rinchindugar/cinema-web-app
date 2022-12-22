import ArticleCard from "@/components/elements/cards/ArticleCard";
import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import slide from "assets/images/slide01.jpg";
import Image from "next/image";
import { useRouter } from "next/router";

export const getServerSideProps = async (props: any) => {
  const { id } = props.query;
  return {
    props: { articleId: id },
  };
};

export default function ArticleDetail(props: any) {
  const { articleId } = props;
  const router = useRouter();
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
        <section className="mt-6 flex flex-col sm:flex-row">
          <section className="bg-[#343434] rounded-xl w-full sm:w-3/4 h-full mb-4 sm:mr-8">
            <section className="bg-[#343434] w-full rounded-xl p-4">
              <section className="w-full">
                <Image
                  height={374}
                  className="rounded-xl"
                  src={slide}
                  alt={""}
                />
              </section>
              <Paragraph
                className="mt-3"
                type="p2"
                label="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз"
              />
            </section>
          </section>
          <section className="sm:w-1/4 space-y-3">
            <ArticleCard
              onClick={() => router.push("/articles/1")}
              title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз"
            />
            <ArticleCard
              onClick={() => router.push("/articles/1")}
              title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз"
            />
            <ArticleCard
              onClick={() => router.push("/articles/1")}
              title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз"
            />
          </section>
        </section>
      </Container>
    </section>
  );
}
