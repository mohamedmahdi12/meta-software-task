import { memo } from 'react';
import './Card.css';

const Card = memo(function Card({ product }) {
  const { title, price, category, image } = product;

  return (
    <article className="card">
      <img className="card__image" src={image} alt={title} />
      <div className="card__body">
        <p className="card__category">{category}</p>
        <h3 className="card__title">{title}</h3>
        <p className="card__price">${price.toFixed(2)}</p>
      </div>
    </article>
  );
});

export default Card;
