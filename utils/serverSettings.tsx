const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
const baseURL = `${BACKEND_URL}/api/`;

const SERVER_SETTINGS = {
  BACKEND_URL,
  baseURL,
  getMoviesUpcoming: {
    url: "movies/upcoming",
  },
  getMoviesNowShowing: {
    url: "movies/now-showing",
  },
  getMovies: {
    url: "movies",
  },
  getShowTimes: {
    url: "showtimes",
  },
  getBookings: {
    url: "bookings",
  },
  getArticles: {
    url: "articles",
  },
  getSliders: {
    url: "sliders",
  },
};

export default SERVER_SETTINGS;
