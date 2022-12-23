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
                label="Япон улс нь далайгаар хүрээлэгдсэн арал улс гэдгийг бид бүхэн мэддэг билээ. Японы газар нутгийн 75% нь уулархаг бүс нутаг бөгөөд үзэсгэлэнт байгальтай , дулаан уур амьсгалтай орон юм. Япон улс нь өнө эртний түүхтэй орон бөгөөд Бүдоо (зодооны урлаг) Кадоо (Икэбана,цэцгийн урлаг) Шёодоо (бийрээр уран бичих урлаг) Кабүки (Японы сонгодог драмын жүжиг) түүнчлэн дэлхийн өв газрууд олон байдаг. Дэлхийн өнцөг булан бүрээс жуулчдийн хөл тасардаггүй юм. Сүүлийн жилд дэлхий нийтэд хүчтэй эдийн засгийн эзэнт гүрэн гэдгээрээ танигдсан. Хүүхэлдэйн кино, зурагт ном, компъютер тоглоом, кино урлаг гэх мэт соёл нь дэлхий нийтийн анхаарлын төвд байдаг."
              />
            </section>
          </section>
          <section className="sm:w-1/4 space-y-3">
            <ArticleCard
              onClick={() => router.push("/articles/1")}
              thumbnail="/1.jpeg"
              title="Япон улс нь далайгаар хүрээлэгдсэн арал улс гэдгийг бид бүхэн мэддэг билээ. Японы газар нутгийн 75% нь уулархаг бүс нутаг ..."
            />
            <ArticleCard
              onClick={() => router.push("/articles/1")}
              thumbnail="/2.jpeg"
              title='Улаанбаатар-2015" Олон улсын кино наадам 10-р сарын 07-11 ны хооронд ТЭНГИС кино театрт зохион байгуулагдах гэж байна'
            />
            <ArticleCard
              onClick={() => router.push("/articles/1")}
              thumbnail="/1.jpeg"
              title="Хүүхэд насаа өнгөрөөсөн гэртээ Жеззабелле бүсгүй аймшигт машины ослын дараагаар ирнэ. Луйзана дахь гэрт нь харин"
            />
          </section>
        </section>
      </Container>
    </section>
  );
}
