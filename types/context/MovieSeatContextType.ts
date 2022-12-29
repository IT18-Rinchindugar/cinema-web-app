import { MovieShowTimeDetailType, PriceAgeType } from "types/modules/movie";

export type SelectTicketType = {
  [key: string]: {
    ADULT?: number;
    CHILD?: number;
  };
};

type SeatType = {
  age: PriceAgeType;
  seatId: string;
  type: string;
};

export type MovieSeatContextType = {
  ticket: SelectTicketType;
  ticketTotalPrice: number;
  ticketCount: number;
  selectSeats: SeatType[];
  loading: boolean;
  data: MovieShowTimeDetailType | null;
  onShowTime: (showTimeId: number) => void;
  onChangeTicketCount: (count: number) => void;
  onChangeTicket: (
    floor: string,
    age: PriceAgeType,
    count: number,
    price: number
  ) => void;
  onChangeSeats: (p: SeatType[]) => void;
  onLoading: (load: boolean) => void;
  clearData: () => void;
};

export type MovieSeatContextPropsType = {
  children: any;
};
