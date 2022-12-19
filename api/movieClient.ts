import directApi from "utils/directApi";
import { MovieDetailType, MovieType } from "types/modules/movie";
import SERVER_SETTINGS from "utils/serverSettings";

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
