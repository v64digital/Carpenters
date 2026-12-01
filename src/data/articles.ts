export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  
  publishedAt?: string;
  author?: string;
  readingMinutes: number;
  body: string;
  published: boolean;
}


export const articles: Article[] = [];

export function getPublishedArticles(): Article[] {
  return articles.filter((a) => a.published);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug && a.published);
}
