import { Article, ArticlesResponse } from '../types';

const BASE_URL = 'https://api.spaceflightnewsapi.net/v4';

export const apiService = {
  async getArticles(): Promise<ArticlesResponse> {
    const response = await fetch(`${BASE_URL}/articles`);
    if (!response.ok) {
      throw new Error('Failed to fetch articles');
    }
    return response.json();
  },

  async getArticleById(id: number): Promise<Article> {
    const response = await fetch(`${BASE_URL}/articles/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch article');
    }
    return response.json();
  }
}; 