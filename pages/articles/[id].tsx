import ArticleCard from "@/components/elements/cards/ArticleCard";
import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import slide from "assets/images/slide01.jpg";
import Image from "next/image";

export const getServerSideProps = async (props: any) => {
  const { id } = props.query;
  return {
    props: { articleId: id },
  };
};

export default function ArticleDetail(props: any) {
  const { articleId } = props;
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
        <section className="mt-6 flex">
          <section className="bg-[#343434] rounded-xl w-3/4 h-full mr-8">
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
          <section className="w-1/4 space-y-3">
            <ArticleCard title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз" />
            <ArticleCard title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз" />
            <ArticleCard title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин минь алтан тайз" />
          </section>
        </section>
      </Container>
    </section>
  );
}
