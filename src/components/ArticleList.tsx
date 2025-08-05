import React from 'react';
import { ArticleListProps } from '../types';
import ArticleCard from './ArticleCard';

const ArticleList: React.FC<ArticleListProps> = ({ articles, onArticleClick, loading }) => {
  if (loading) {
    return (
      <div className="container py-5">
        <div className="row g-4">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="card h-100">
                <div className="placeholder-glow">
                  <div className="placeholder col-12" style={{ height: '200px' }}></div>
                  <div className="card-body">
                    <div className="placeholder col-8 mb-2"></div>
                    <div className="placeholder col-10 mb-3"></div>
                    <div className="placeholder col-12 mb-2"></div>
                    <div className="placeholder col-12 mb-2"></div>
                    <div className="placeholder col-12 mb-4"></div>
                    <div className="d-flex justify-content-between">
                      <div className="placeholder col-4"></div>
                      <div className="placeholder col-3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="container py-5">
        <div className="row">
          <div className="col-12 text-center">
            <h2 className="h3 text-danger mb-4">No Articles Found</h2>
            <p className="text-muted">Try refreshing the page or check back later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row g-4">
        {articles.map((article) => (
          <div key={article.id} className="col-md-6 col-lg-4">
            <ArticleCard 
              article={article} 
              onClick={onArticleClick}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArticleList; 