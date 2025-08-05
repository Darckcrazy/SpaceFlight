// API Response Interfaces
export interface Article {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
  launches: Launch[];
  events: Event[];
}

export interface Launch {
  launch_id: string;
  provider: string;
}

export interface Event {
  event_id: number;
  provider: string;
}

export interface ArticlesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
}

// Component Props Interfaces
export interface ArticleCardProps {
  article: Article;
  onClick: (id: number) => void;
}

export interface ArticleListProps {
  articles: Article[];
  onArticleClick: (id: number) => void;
  loading: boolean;
}

export interface ArticleDetailProps {
  article: Article | null;
  loading: boolean;
}

export interface HeaderProps {
  title: string;
} 