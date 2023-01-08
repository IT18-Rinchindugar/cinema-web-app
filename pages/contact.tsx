import Container from "@/components/elements/container";
import { Location, Mail, PhoneSquareAlt } from "@/components/elements/icons";
import { Heading } from "@/components/elements/typography";
import Colors from "constants/Colors";
import { useMinWidth } from "lib/hooks";
import Head from "next/head";

export default function Contact() {
  const { sm } = useMinWidth();
  return (
    <section>
      <Head>
        <script
          async
          defer
          src="https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v15.0&appId=591617365263763&autoLogAppEvents=1"
          nonce="nyciEaAR"
        ></script>
      </Head>
      <Container>
        <section className="mt-14">
          <Heading type="h2" label="ХОЛБОО БАРИХ" color="white" />
          <div className="w-full mt-2 h-0.5 bg-grey rounded" />
        </section>
        <section className="mt-[20px] sm:mt-[70px] sm:ml-[94px]">
          <Heading
            type="h3"
            label="Манай Facebook хуудсанд LIKE дарж нэгдээрэй"
            className="text-center sm:text-left"
          />
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-10 mt-6 sm:mx-4 lg:mx-10">
          <section className="max-w-[33.188rem]">
            <iframe
              src={`https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D100066965771849&tabs=timeline&width=${
                !sm ? 335 : 642
              }&height=${
                !sm ? 290 : 440
              }&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=591617365263763`}
              width={!sm ? 335 : 642}
              height={!sm ? 290 : 442}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              className="w-full"
            ></iframe>
          </section>
          <section className="bg-[#343434] rounded-xl p-8 lg:p-12 max-w-[29.188rem]">
            <section className="flex justify-start items-center">
              <Location width={24} height={34} fill={Colors.white} />
              <Heading
                type="h5"
                label="Хаяг: Өмнөговь аймаг, Даланзадгад сум, 6-р баг"
                className="ml-3"
              />
            </section>
            <section className="flex justify-start items-center mt-5">
              <Mail width={24} height={34} fill={Colors.white} />
              <Heading
                type="h5"
                label="Имэйл: hjtuma03@gmail.com"
                className="ml-3"
              />
            </section>
            <section className="flex justify-start items-center mt-5">
              <PhoneSquareAlt width={24} height={34} fill={Colors.white} />
              <Heading
                type="h5"
                label="Утас: 70533210, 70533060"
                className="ml-3"
              />
            </section>
          </section>
        </section>
      </Container>
    </section>
  );
}
