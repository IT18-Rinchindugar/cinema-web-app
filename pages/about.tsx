import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import slide from "assets/images/slide01.jpg";
import Image from "next/image";

export default function About() {
  return (
    <section className="md:h-screen-60">
      <Container>
        <section className="mt-14">
          <Heading
            type="h2"
            label="Бидний тухай"
            color="white"
            className="uppercase"
          />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 bg-[#343434] rounded-xl p-4">
          <section>
            <section>
              <Image height={374} src={slide} alt={""} />
            </section>
          </section>
          <section className="max-w-[29.188rem]">
            <Paragraph
              type="p2"
              label="      1931 онд Богдхаан уулын аймгаас Дэлгэрхангай, Хоёр Өлзийт, Шанхай уулын хошууд, Цэцэрлэг мандалын аймгаас Говь гурван сайхан уулын хошууг оруулан Өмнөговь аймгийг байгуулж, Зүүн сайхан уулын ар дахь Даланбулаг усыг түшиглүүлэн аймгийн төвийг суурьшуулж Даланзадгай хэмээн нэрийджээ.
      Одоогийн Ханхогор сумын нутаг дахь “Таван овоо”-гийн сүм хийдийн цогчин жасын 8 ханатай гэрийг авчирч “Үлгэр жишээ улаан гэр” нэртэйгээр барьж чимэглэн тохижуулж, ухуулга сурталчилгааны ажил, урлагийн тоглолт хийж эхэлснээр манай аймгийн Соёл, урлагийн байгууллагын эхлэл ийнхүү 1931 онд анх тавигджээ."
            />
          </section>
        </section>
      </Container>
    </section>
  );
}
