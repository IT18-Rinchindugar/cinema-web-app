import {
  getMoviesUpcoming,
  getMoviesNowShowing,
  getMovieById,
} from "api/movieClient";
import useSWR from "swr";
import SERVER_SETTINGS from "utils/serverSettings";

export function useMoviesUpcoming() {
  const { data, error } = useSWR(
    `${SERVER_SETTINGS.getMoviesUpcoming.url}`,
    async () => getMoviesUpcoming()
  );

  return {
    data,
    loading: !data && !error,
    error,
  };
}

export function useMoviesNowShowing() {
  const { data, error } = useSWR(
    `${SERVER_SETTINGS.getMoviesNowShowing.url}`,
    async () => getMoviesNowShowing()
  );

  return {
    data,
    loading: !data && !error,
    error,
  };
}

export function useMoviesById(movieId: number) {
  const { data, error } = useSWR(
    `${SERVER_SETTINGS.getMovies.url}/${movieId}`,
    async () => getMovieById(movieId)
  );

  return {
    data,
    loading: !data && !error,
    error,
  };
}
