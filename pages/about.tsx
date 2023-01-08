import Container from "@/components/elements/container";
import { Heading, Paragraph } from "@/components/elements/typography";
import slide from "assets/images/slide01.jpg";
import Image from "next/image";

export default function About() {
  return (
    <section>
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
        <section className=" mt-6 bg-[#343434] rounded-xl p-4">
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <section className="float-none">
              <section className="float-none">
                <Image height={374} src={slide} alt={""} />
              </section>
            </section>
            <section className="max-w-[29.188rem]">
              <Paragraph
                type="p2"
                label="ӨМНӨГОВЬ АЙМГИЙН ХӨГЖИМТ ЖҮЖГИЙН ТЕАТР"
              />
              <Paragraph
                type="p2"
                label="МАХН-ын Улс Төрийн Товчооны  1984.01.26-нй 42 дугаар тогтоол, БНМАУ-ын Соёлын Яамны  сайдын 1984.12.27-ны 394 дүгээр тушаалаар Өмнөговь аймгийн Соёлын ордонг “Хөгжимт Драмын Театр” болгож 1984.12.28-нд  “Говийн ая дуу”  концерт С.Удвалын зохиол “Мартагдашгүй  гурван жил” жүжгээр  нээлтээ хийж байсан."
                className="mt-3"
              />
              <Paragraph
                type="p2"
                label="2022 онд орон нутгийн хөрөнгө оруулалтаар Даланзадгад сумын шинэ суурьшлын бүсэд баригдсан 850 хүний суудалтай Хөгжимт жүжгийн театрын  барилга нь архитектурын өвөрмөц шийдэл бүхий бөмбөгөр дугуй хийцтэй, бүрэн цутгамал зоорины"
                className="mt-3"
              />
            </section>
          </section>
          <section>
            <Paragraph
              type="p2"
              label="давхраас гадна 7 давхар барилгатай дүйцэхүйц өндөртэй 4 давхар барилга, нийт ашигтай талбай 10686 м2, нийт эзлэхүүн 55332 м3 
              Театрын шинэ барилгыг 2022 оны 3 сард хүлээж авч нийт 68 албан хаагчтай уран бүтээлч, 27 албан хаагч үйл ажиллагаа явуулж байна. Үүнээс мэргэжлийн уран бүтээлчдийн эзлэх хувь нь 61% байна."
            />
            <section className="ml-10 sm:ml-40 mt-4">
              <ul>
                <li className="list-disc text-white">
                  <Paragraph
                    type="p2"
                    label="Захиргаа аж ахуйн анги 27 албан хаагч"
                  />
                </li>
                <li className="list-disc text-white">
                  <Paragraph
                    type="p2"
                    label="Найрал дууны анги 12 уран бүтээлч"
                  />
                </li>
                <li className="list-disc text-white">
                  <Paragraph type="p2" label="Бүжиг анги 13 уран бүтээлч" />
                </li>
                <li className="list-disc text-white">
                  <Paragraph type="p2" label="Хөгжим анги 13 уран бүтээлч" />
                </li>
                <li className="list-disc text-white">
                  <Paragraph type="p2" label="Драм анги 3 уран бүтээлч" />
                </li>
              </ul>
            </section>
          </section>
        </section>
      </Container>
    </section>
  );
}
