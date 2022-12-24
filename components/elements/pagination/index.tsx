/* eslint-disable react/button-has-type */
import React from "react";
import Colors from "constants/Colors";
import RCPagination from "rc-pagination";

import { Heading } from "@/components/elements/typography";
import { ButtonProps } from "@/types/elements/Button";
import { PaginationProps } from "@/types/elements/Pagination";
import {
  ArrowNext,
  ArrowPrev,
  LeftDroprightCircle,
  RightDroprightCircle,
} from "../icons";

function PaginationButton({
  children,
  bgColor = "green",
  onClick,
  className,
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-full w-full h-full bg-color-6 ${className}`}
      style={{ backgroundColor: Colors[bgColor] }}
    >
      <div className="flex items-center justify-center">{children}</div>
    </button>
  );
}

function Pagination({
  perPage,
  totalPage,
  activePage,
  setActivePage,
}: PaginationProps) {
  const itemRender = (current: any, type: any) => {
    if (type === "prev") {
      return (
        <section className="cursor-pointer mr-2 p-2 rounded-full">
          <LeftDroprightCircle />
        </section>
      );
    }
    if (type === "next") {
      return (
        <section className="cursor-pointer ml-4 p-2 rounded-full">
          <RightDroprightCircle />
        </section>
      );
    }
    return (
      <section className="w-10 h-10 ml-3">
        <PaginationButton
          bgColor={current - 1 === activePage ? "green" : "grey"}
        >
          <Heading
            label={current}
            type="h5"
            color={current - 1 === activePage ? "color-1" : "color-2"}
          />
        </PaginationButton>
      </section>
    );
  };

  return (
    <RCPagination
      className="flex flex-row justify-center items-center"
      pageSize={perPage}
      onChange={(pageIndex: number) => setActivePage(pageIndex - 1)}
      total={totalPage}
      itemRender={itemRender}
      showTitle={false}
    />
  );
}

export default Pagination;
