import React from "react";
import Image from "next/image";
import { isMobile } from "react-device-detect";
import { QpayUrl } from "@/types/modules/payment";
import QPayMobileItem from "@/components/modules/payment/QPayMobileItem";
import { Paragraph } from "@/components/elements/typography";

type QPayItemProps = {
  urls: QpayUrl[];
  qPayDeeplink: string;
  qrImage: string;
};

function QPayItem({ urls, qPayDeeplink, qrImage }: QPayItemProps) {
  return (
    <section>
      {isMobile ? (
        <div className="w-full">
          <Paragraph
            color="white"
            label="QPAY сонголтууд"
            className="mb-4 mt-2"
          />
          {urls.map((deeplink) => (
            <QPayMobileItem
              key={qPayDeeplink}
              link={qPayDeeplink}
              description={deeplink.description}
              logo={deeplink.logo}
            />
          ))}
        </div>
      ) : (
        <figure className="sm:mt-4">
          <Image
            width={300}
            height={300}
            src={`data:image/jpeg;base64,${qrImage}`}
            className="object-cover"
            alt={""}
          />
        </figure>
      )}
    </section>
  );
}

export default QPayItem;
