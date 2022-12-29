/* eslint-disable react-hooks/exhaustive-deps */
import React, { useMemo, useState } from "react";

import {
  MovieSeatContextType,
  MovieSeatContextPropsType,
  SelectTicketType,
} from "@/types/context/MovieSeatContextType";
import { MovieShowTimeDetailType, PriceAgeType } from "@/types/modules/movie";
import { getShowTimeById } from "api/movieClient";
import { useEffect } from "react";
type SeatType = {
  age: PriceAgeType;
  seatId: string;
  type: string;
};

const defaultValue: MovieSeatContextType = {
  ticket: {},
  ticketCount: 0,
  ticketTotalPrice: 0,
  selectSeats: [],
  loading: false,
  data: null,
  onShowTime: (_showTimeId: number) => null,
  onChangeTicketCount: (count: number) => 0,
  onChangeTicket: (
    floor: string,
    age: PriceAgeType,
    count: number,
    price: number
  ) => null,
  onChangeSeats: (p: SeatType[]) => null,
  onLoading: (load: Boolean) => false,
  clearData: () => null,
};

export function getData() {
  if (!process.browser) return null;
  return localStorage.getItem("data");
}

export function getTicket() {
  if (!process.browser) return null;
  return localStorage.getItem("ticket");
}

export function getDeviceToken() {
  if (!process.browser) return null;
  return localStorage.getItem("deviceToken");
}

export const MovieSeatContext = React.createContext(defaultValue);

export function MovieSeatContextProvider({
  children,
}: MovieSeatContextPropsType) {
  const [data, setData] = useState<MovieShowTimeDetailType | null>(null);
  const [ticket, setTicket] = useState<SelectTicketType>({});
  const [ticketTotalPrice, setTicketTotalPrice] = useState<number>(0);
  const [ticketCount, setTicketCount] = useState<number>(0);
  const [selectSeats, setSelectSeats] = useState<SeatType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const clearData = () => {
    setLoading(true);
    setTicket({});
    setTicketCount(0);
    setTicketTotalPrice(0);
    setData(null);
    localStorage.removeItem("data");
  };

  const fetchData = async (showTimeId: number) => {
    await getShowTimeById(showTimeId)
      .then((_res) => {
        setData(_res);
        localStorage.setItem("data", JSON.stringify(_res));
      })
      .finally(() => setLoading(false));
  };

  const onShowTime = async (showTimeId: number) => {
    setLoading(true);
    setTicket({});
    setTicketCount(0);
    setTicketTotalPrice(0);
    await fetchData(showTimeId);
  };

  const onChangeTicketCount = (count: number) => {
    setTicketCount((prev) => prev + count);
  };

  const onChangeTicket = (
    floor: string,
    age: PriceAgeType,
    count: number,
    price: number
  ) => {
    const convertPrice = Number(price);
    const convertCount = Number(count);
    if (ticket[floor]) {
      let a = ticket[floor][age];
      if (a) {
        if (a > convertCount) {
          setTicketTotalPrice(ticketTotalPrice - convertPrice);
        } else {
          setTicketTotalPrice(convertPrice + ticketTotalPrice);
        }
      } else {
        setTicketTotalPrice(convertPrice + ticketTotalPrice);
      }
      ticket[floor][age] = convertCount;
      setTicket(ticket);
      return;
    }

    if (age === "ADULT") {
      ticket[floor] = {
        ADULT: convertCount,
      };
      setTicketTotalPrice(convertCount * convertPrice + ticketTotalPrice);
      setTicket(ticket);
      return;
    }

    if (age === "CHILD") {
      ticket[floor] = {
        CHILD: convertCount,
      };
      setTicketTotalPrice(convertCount * convertPrice + ticketTotalPrice);
      setTicket(ticket);
      return;
    }
  };

  const onChangeSeats = (p: SeatType[]) => {
    setSelectSeats(p);
  };

  const onLoading = (load: boolean) => {
    setLoading(load);
  };

  const values = useMemo(
    () => ({
      data,
      loading,
      onShowTime,
      ticket,
      onChangeTicket,
      ticketTotalPrice,
      ticketCount,
      onChangeTicketCount,
      selectSeats,
      onChangeSeats,
      onLoading,
      clearData,
    }),
    [
      data,
      loading,
      onShowTime,
      ticket,
      ticketTotalPrice,
      selectSeats,
      onChangeTicket,
      onChangeSeats,
      onLoading,
      clearData,
    ]
  );

  useEffect(() => {
    async function loadUserFromCookies() {
      setLoading(true);
      const data = getData();
      const ticket = getTicket();
      if (data) {
        setData(JSON.parse(data));
        // if (ticket) {
        //   setTicket(JSON.parse(ticket));
        // }
      }

      setLoading(false);
    }
    loadUserFromCookies();
  }, []);

  return (
    <MovieSeatContext.Provider value={values}>
      {children}
    </MovieSeatContext.Provider>
  );
}
