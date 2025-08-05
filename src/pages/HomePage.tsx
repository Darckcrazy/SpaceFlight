import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Article } from '../types';
import { apiService } from '../services/api';
import ArticleList from '../components/ArticleList';

const HomePage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiService.getArticles();
        setArticles(response.results);
      } catch (err) {
        setError('Failed to load articles. Please try again later.');
        console.error('Error fetching articles:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const handleArticleClick = (id: number) => {
    navigate(`/article/${id}`);
  };

  if (error) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <h2 className="h3 text-danger mb-4">Error Loading Articles</h2>
            <p className="text-muted mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="btn btn-space"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      <ArticleList 
        articles={articles} 
        onArticleClick={handleArticleClick}
        loading={loading}
      />
    </div>
  );
};

export default HomePage; 