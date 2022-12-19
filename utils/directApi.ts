import axios from "axios";
import SERVER_SETTINGS from "utils/serverSettings";

const directApi = axios.create({
  baseURL: SERVER_SETTINGS.baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

directApi.interceptors.response.use(
  (response) => response,
  (error) => {
    // whatever you want to do with the error
    throw error.response;
  }
);

export default directApi;
