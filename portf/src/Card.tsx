import React from 'react';
import { Link } from 'react-router-dom';
import './Card.css';

type CardProps = {
  title: string;
  imgUrl: string;
  body: string;
  scrollTo: string;
};

function Card({ title, imgUrl, body, scrollTo }: CardProps) {
  return (
    <Link className="card-container" to={`/projects#${scrollTo}`} aria-labelledby={scrollTo}>
      <img src={imgUrl} width="1024" height="1024" alt="" />
      <div className="card-content">
        <h2 id={scrollTo}>{title}</h2>
        <p>{body}</p>
      </div>
    </Link>
  );
}

export default Card;
