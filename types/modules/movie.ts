import { type } from "os";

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
  Энгийн: {
    ADULT: number;
    CHILD: number;
  };
  Лоож: {
    ADULT: number;
    CHILD: number;
  };
};

export type ScreenFloorType = "Энгийн" | "Лоож";

export type ScreenType = {
  id: number;
  number: string;
  capacity: number;
  type: string;
  floors: ScreenFloorType[];
};

export type ShowTimeType = {
  id: number;
  startTime: string;
  prices: PriceType;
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
