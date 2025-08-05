import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Article } from '../types';
import { apiService } from '../services/api';
import ArticleDetail from '../components/ArticleDetail';

const ArticlePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArticle = async () => {
      if (!id) {
        setError('Article ID is required');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const articleData = await apiService.getArticleById(parseInt(id));
        setArticle(articleData);
      } catch (err) {
        setError('Failed to load article. Please try again later.');
        console.error('Error fetching article:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  const handleBackClick = () => {
    navigate('/');
  };

  if (error) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <h2 className="h3 text-danger mb-4">Error Loading Article</h2>
            <p className="text-muted mb-4">{error}</p>
            <div className="d-flex gap-3 justify-content-center">
              <button 
                onClick={handleBackClick}
                className="btn btn-secondary"
              >
                Back to Home
              </button>
              <button 
                onClick={() => window.location.reload()}
                className="btn btn-space"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      {/* Back Button */}
      <div className="container pt-4">
        <div className="row">
          <div className="col-12">
            <button 
              onClick={handleBackClick}
              className="btn btn-link text-decoration-none p-0 mb-4"
            >
              ← Back to Articles
            </button>
          </div>
        </div>
      </div>
      
      <ArticleDetail 
        article={article}
        loading={loading}
      />
    </div>
  );
};

export default ArticlePage; 