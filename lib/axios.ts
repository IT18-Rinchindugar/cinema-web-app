import axios from "axios";
import { configure } from "axios-hooks";
import LRU from "lru-cache";
import SERVER_SETTINGS from "utils/serverSettings";

const instance = axios.create({
  baseURL: SERVER_SETTINGS.baseURL,
});

instance.interceptors.request.use(
  (config: any) => {
    return config;
  },
  (error) => {
    Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

const cache = new LRU({ max: 10 });

configure({ axios: instance, cache });
export default instance;
