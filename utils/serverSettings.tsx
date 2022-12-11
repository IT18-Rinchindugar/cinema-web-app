const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
const baseURL = `${BACKEND_URL}/api/`;

const SERVER_SETTINGS = {
  BACKEND_URL,
  baseURL,
};

export default SERVER_SETTINGS;
