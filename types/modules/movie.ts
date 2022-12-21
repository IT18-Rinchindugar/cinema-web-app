export type MovieType = {
  id: number;
  name: string;
  poster: string;
  trailer?: string;
  releaseDate: string;
  duration?: number;
  genre?: string;
  description: string;
  createdAt: string;
};

export type PriceAgeType = "ADULT" | "CHILD";

export type PriceType = {
  floorName: string;
  floorNumber: string;
  ADULT: number;
  CHILD: number;
};

export type ScreenType = {
  id: number;
  number: string;
  capacity: number;
  type: string;
  floors: string[];
};

export type ShowTimeType = {
  id: number;
  startTime: string;
  prices: PriceType[];
  screen: ScreenType;
};

export type MovieDetailType = {
  id: number;
  name: string;
  poster: string;
  trailer?: string;
  releaseDate: string;
  duration?: number;
  genre?: string;
  description: string;
  createdAt: string;
  showtimes: ShowTimeType[];
};

export type SeatDetailType = {
  id: string;
  seatName: string;
  isAvailable: boolean;
};

export type SeatType = {
  [key in string]: SeatDetailType[][];
};

export type MovieShowTimeDetailType = {
  showtime: ShowTimeType & {
    movie: MovieType;
  };
  seats: SeatType;
  bookedSeats: SeatDetailType[];
};
