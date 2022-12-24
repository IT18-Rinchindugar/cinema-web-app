import directApi from "utils/directApi";
import SERVER_SETTINGS from "utils/serverSettings";
import { ArticleDetailType, GetArticleType } from "@/types/modules/article";
import { PaginationType } from "@/types/elements/Pagination";

export type GetArticleProps = {
  query?: {};
  pagination: PaginationType;
};

export async function getArticles({
  query,
  pagination: { page = 0, perPage = 4, sort = ["createdAt", "DESC"] },
}: GetArticleProps) {
  const pagination = { page, perPage, sort };
  const response = await directApi.get<GetArticleType>(
    SERVER_SETTINGS.getArticles.url,
    {
      params: {
        ...pagination,
        filter: query,
      },
    }
  );
  return response.data;
}

export async function getArticleById(articleId: number) {
  const response = await directApi.get<ArticleDetailType>(
    `${SERVER_SETTINGS.getArticles.url}/${articleId}`
  );
  return response.data;
}
