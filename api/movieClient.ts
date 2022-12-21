import directApi from "utils/directApi";
import {
  MovieDetailType,
  MovieShowTimeDetailType,
  MovieType,
  PriceAgeType,
} from "types/modules/movie";
import SERVER_SETTINGS from "utils/serverSettings";
import { OrderType } from "@/types/modules/payment";
import { getDeviceToken } from "context/movieSeatContext";
import uuid from "react-uuid";

export async function getMoviesNowShowing() {
  const response = await directApi.get<MovieType[]>(
    SERVER_SETTINGS.getMoviesNowShowing.url
  );
  return response.data;
}

export async function getMoviesUpcoming() {
  const response = await directApi.get<MovieType[]>(
    SERVER_SETTINGS.getMoviesUpcoming.url
  );
  return response.data;
}

export async function getMovieById(movieId: number) {
  const response = await directApi.get<MovieDetailType>(
    `${SERVER_SETTINGS.getMovies.url}/${movieId}`
  );
  return response.data;
}

export async function getShowTimeById(showTimeId: number) {
  const response = await directApi.get<MovieShowTimeDetailType>(
    `${SERVER_SETTINGS.getShowTimes.url}/${showTimeId}`
  );
  return response.data;
}

type SeatType = {
  age: PriceAgeType;
  seatId: string;
  type: string;
};

export async function postBooking(
  showTimeId: string | number,
  seats: SeatType[],
  user: {
    username: string;
    phoneNumber: string;
    email: string;
  },
  provider = "QPAY"
): Promise<OrderType> {
  let deviceToken = getDeviceToken();

  if (!deviceToken) {
    deviceToken = uuid();
    localStorage.setItem("deviceToken", deviceToken);
  }

  const response = await directApi.post(
    `${SERVER_SETTINGS.getBookings.url}/${showTimeId}`,
    {
      seats,
      user: {
        ...user,
        deviceToken,
      },
      provider,
    }
  );

  return response.data;
}
