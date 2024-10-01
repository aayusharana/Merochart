import React from 'react';
import "./index.css"
interface CardProps {
  title: string;
  description: string;
  image: string;
  location: string;
  additionalInfo?: string; 
}

const Card: React.FC<CardProps> = ({ title, description, image, location, additionalInfo }) => {
  return (
    <div className="card-container" >
      <div className="card-image">
        <img src={image} alt={title} />
      </div>
      <div className="card-content">
        <h1 className="card-title">{title}</h1>
        <p className="card-description">{description}</p>
        <div className="card-location">
          <span className="location-icon">📍</span>
          <span className="location-name">{location}</span>
        </div>
        {additionalInfo && <p className="card-additional-info">{additionalInfo}</p>}
      </div>
    </div>
  );
};

export default Card;
