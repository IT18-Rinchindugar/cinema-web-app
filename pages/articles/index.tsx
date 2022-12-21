import Button from "@/components/elements/buttons";
import ArticleCard from "@/components/elements/cards/ArticleCard";
import Container from "@/components/elements/container";
import { Heading } from "@/components/elements/typography";

export default function Article() {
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
          <ArticleCard title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин" />
          <ArticleCard title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин" />
          <ArticleCard title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин" />
          <ArticleCard title="Тэнүүн их говьдоо нэрээ мөнхөлж тэшүүлэн жонжиж бурханы орондоо одсон хайрт дуучин" />
        </section>
      </Container>
    </section>
  );
}
