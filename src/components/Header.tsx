import React from 'react';
import { HeaderProps } from '../types';

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="header-space py-4 shadow">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold mb-2">
              🚀 {title}
            </h1>
            <p className="lead opacity-75">
              Latest Spaceflight News and Updates
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 