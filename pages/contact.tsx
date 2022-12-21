import Container from "@/components/elements/container";
import { Location, Mail, PhoneSquareAlt } from "@/components/elements/icons";
import { Heading } from "@/components/elements/typography";
import Colors from "constants/Colors";
import { useRouter } from "next/router";

export default function Contact() {
  const router = useRouter();
  return (
    <section>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="ХОЛБОО БАРИХ" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-20 mt-6 sm:mx-4 lg:mx-10">
          <section className="max-w-[29.188rem]">
            <Heading
              type="h3"
              label="Манай Facebook хуудсанд LIKE дарж нэгдээрэй"
            />
          </section>
          <section className="bg-[#343434] rounded-xl p-8 lg:p-12 max-w-[29.188rem]">
            <section className="flex justify-start items-center">
              <Location width={24} height={34} fill={Colors.white} />
              <Heading
                type="h5"
                label="Хаяг: Өмнөговь аймаг, Даланзадгад"
                className="ml-3"
              />
            </section>
            <section className="flex justify-start items-center mt-5">
              <Mail width={24} height={34} fill={Colors.white} />
              <Heading
                type="h5"
                label="Имэйл: info@umateatr.mn"
                className="ml-3"
              />
            </section>
            <section className="flex justify-start items-center mt-5">
              <PhoneSquareAlt width={24} height={34} fill={Colors.white} />
              <Heading type="h5" label="Утас: 8817-0102" className="ml-3" />
            </section>
          </section>
        </section>
      </Container>
    </section>
  );
}
