import React from 'react';
import { ArticleCardProps } from '../types';

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div 
      className="card card-space h-100 cursor-pointer"
      onClick={() => onClick(article.id)}
      style={{ cursor: 'pointer' }}
    >
      <div className="position-relative">
        <img 
          src={article.image_url} 
          alt={article.title}
          className="card-img-top"
          style={{ height: '200px', objectFit: 'cover' }}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/400x200?text=Space+News';
          }}
        />
        {article.featured && (
          <span className="position-absolute top-0 end-0 badge bg-warning text-dark m-2">
            FEATURED
          </span>
        )}
      </div>
      
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <small className="text-primary fw-semibold">
            {article.news_site}
          </small>
          <small className="text-muted">
            {formatDate(article.published_at)}
          </small>
        </div>
        
        <h5 className="card-title line-clamp-2 mb-3">
          {article.title}
        </h5>
        
        <p className="card-text line-clamp-3 mb-4 flex-grow-1">
          {article.summary}
        </p>
        
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <div className="d-flex gap-2">
            {article.launches.length > 0 && (
              <span className="badge bg-success">
                {article.launches.length} Launch{article.launches.length > 1 ? 'es' : ''}
              </span>
            )}
            {article.events.length > 0 && (
              <span className="badge bg-info">
                {article.events.length} Event{article.events.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
          
          <button className="btn btn-link text-decoration-none p-0">
            Read More →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard; 