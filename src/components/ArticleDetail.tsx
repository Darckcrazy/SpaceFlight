import React from 'react';
import { ArticleDetailProps } from '../types';

const ArticleDetail: React.FC<ArticleDetailProps> = ({ article, loading }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="placeholder-glow">
              <div className="placeholder col-8 mb-4"></div>
              <div className="placeholder col-12 mb-5" style={{ height: '400px' }}></div>
              <div className="placeholder col-10 mb-4"></div>
              <div className="placeholder col-12 mb-2"></div>
              <div className="placeholder col-12 mb-2"></div>
              <div className="placeholder col-12 mb-2"></div>
              <div className="placeholder col-12 mb-2"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 text-center">
            <h2 className="h3 text-danger mb-4">Article Not Found</h2>
            <p className="text-muted">The article you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Header */}
          <div className="mb-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="text-primary fw-semibold fs-5">
                {article.news_site}
              </span>
              <div className="d-flex gap-4">
                <small className="text-muted">
                  Published: {formatDate(article.published_at)}
                </small>
                <small className="text-muted">
                  Updated: {formatDate(article.updated_at)}
                </small>
              </div>
            </div>
            
            <h1 className="display-5 fw-bold mb-4">
              {article.title}
            </h1>
            
            <div className="d-flex gap-3 mb-4">
              {article.featured && (
                <span className="badge bg-warning text-dark">
                  FEATURED
                </span>
              )}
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
          </div>

          {/* Featured Image */}
          <div className="mb-5">
            <img 
              src={article.image_url} 
              alt={article.title}
              className="img-fluid rounded shadow"
              style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://via.placeholder.com/800x400?text=Space+News';
              }}
            />
          </div>

          {/* Summary */}
          <div className="mb-5">
            <h2 className="h3 mb-4">Summary</h2>
            <p className="lead">
              {article.summary}
            </p>
          </div>

          {/* Launches Section */}
          {article.launches.length > 0 && (
            <div className="mb-5">
              <h2 className="h3 mb-4">Related Launches</h2>
              <div className="row g-3">
                {article.launches.map((launch, index) => (
                  <div key={index} className="col-md-6">
                    <div className="card border-success">
                      <div className="card-body">
                        <h5 className="card-title text-success">Launch ID: {launch.launch_id}</h5>
                        <p className="card-text text-success-emphasis">Provider: {launch.provider}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Events Section */}
          {article.events.length > 0 && (
            <div className="mb-5">
              <h2 className="h3 mb-4">Related Events</h2>
              <div className="row g-3">
                {article.events.map((event, index) => (
                  <div key={index} className="col-md-6">
                    <div className="card border-info">
                      <div className="card-body">
                        <h5 className="card-title text-info">Event ID: {event.event_id}</h5>
                        <p className="card-text text-info-emphasis">Provider: {event.provider}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* External Link */}
          <div className="text-center">
            <a 
              href={article.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-space btn-lg"
            >
              Read Full Article →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail; 