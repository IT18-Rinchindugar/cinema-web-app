import directApi from "utils/directApi";
import SERVER_SETTINGS from "utils/serverSettings";

export type SliderType = {
  id: number;
  description: string;
  link: string;
  rank: number;
  image: string;
  createdAt: string;
};

export type GetSliderType = {
  count: number;
  rows: SliderType[];
};

export async function getSliders() {
  const pagination = { page: 0, perPage: 5, sort: ["rank", "ASC"] };
  const response = await directApi.get<GetSliderType>(
    SERVER_SETTINGS.getSliders.url,
    {
      params: {
        ...pagination,
      },
    }
  );
  return response.data;
}
