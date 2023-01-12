/* eslint-disable jsx-a11y/alt-text */
import React from "react";

type QPayMobileItemProps = {
  link: string;
  description: string;
  logo: string;
};

function QPayMobileItem({ link, description, logo }: QPayMobileItemProps) {
  return (
    <div className="mb-2 w-full">
      <button
        onClick={() => window.open(link)}
        className="w-11/12 flex !justify-between items-center rounded-full border-[0.05rem] bg-green px-4 py-3"
      >
        <p className="text-white w-[240px] text-left">{description}</p>
        <figure className="h-6 w-6">
          <img src={logo} className="h-6 w-6 rounded" />
        </figure>
      </button>
    </div>
  );
}

export default QPayMobileItem;
