import Colors from "constants/Colors";
import Image from "next/image";
import Button from "@/components/elements/buttons";
import { ArrowDroprightCircle } from "@/components/elements/icons";
import { Paragraph } from "@/components/elements/typography";
import slide from "assets/images/slide01.jpg";

type ArticleCardType = {
  thumbnail?: string;
  title: string;
  onClick: () => void;
};

function ArticleCard(props: ArticleCardType) {
  const { thumbnail = slide, title, onClick } = props;
  return (
    <section className="bg-[#343434] rounded-xl p-4">
      <Image
        height={374}
        width={424}
        className="rounded-xl"
        src={thumbnail}
        alt={""}
      />
      <Paragraph className="mt-3" type="p2" label={title} />
      <section className="mt-2 w-full text-right">
        <Button onClick={onClick}>
          <Paragraph
            type="p3"
            label="Дэлгэрэнгүй"
            className="sm:p2"
            color="white"
          />
          <ArrowDroprightCircle
            className="ml-2"
            width={21}
            height={21}
            fill={Colors.white}
          />
        </Button>
      </section>
    </section>
  );
}

export default ArticleCard;
