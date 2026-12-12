import React from "react";
// Task 2: receive props using destructuring.
// isNew is optional and defaults to false.
export default function ProductCard({
  title,
  description,
  price,
  image,
  isNew = false,
}) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {isNew && <span className="new-badge">NEW</span>}
        <button className="favorite-button" aria-label="Add to favorites">♡</button>
        <img className="product-image" src={image} alt={title} />
      </div>
      <div className="product-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <strong className="product-price">${price.toFixed(2)}</strong>
        <button className="cart-button">♧　Add to Cart</button>
      </div>
    </article>
  );
}
