export type ArticleType = {
  id: number;
  title: string;
  description: string;
  image: string;
  createdAt: string;
};

export type GetArticleType = {
  count: number;
  rows: ArticleType[];
};

export type ArticleDetailType = {
  content: string;
} & ArticleType;
