import React from "react";
import { FaHeart, FaStar } from "react-icons/fa";

function ProductCard({ product }) {
  const {
    image,
    sizes,
    name,
    brand,
    price,
    oldPrice,
    reviews,
    rating,
    freeShipping,
    sale,
  } = product;

  // Generate star rating
  const stars = Array(5)
    .fill(0)
    .map((_, i) => <FaStar key={i} color={i < rating ? "#f5a623" : "#ddd"} />);

  return (
    <div className="card border-0 shadow-sm" style={{ borderRadius: "10px" }}>
      {/* Product Image */}
      <div className="position-relative">
        <img
          src={image}
          alt={name}
          className="card-img-top"
          style={{ borderRadius: "10px" }}
        />
        {/* Favorite Button */}
        <button
          className="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle"
          style={{ border: "1px solid #ddd" }}
        >
          <FaHeart color="#7d28c4" />
        </button>
        {/* Sale Badge */}
        {sale && (
          <span className="badge bg-danger position-absolute bottom-0 start-0 m-2">
            Sale
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="card-body">
        <small className="text-muted">{sizes}</small>
        <h6 className="mt-1">
          {name} by {brand}
        </h6>

        {/* Pricing */}
        <div>
          <span className="fw-bold text-danger me-2">${price}</span>
          {oldPrice && (
            <small className="text-muted text-decoration-line-through">
              ${oldPrice}
            </small>
          )}
        </div>

        {/* Rating */}
        <div
          className="d-flex align-items-center my-1"
          style={{ fontSize: "0.9rem" }}
        >
          {stars}
          <span className="ms-2 text-muted">({reviews})</span>
        </div>

        {/* Free shipping */}
        {freeShipping && <small className="text-success">Free shipping</small>}
      </div>
    </div>
  );
}

export default ProductCard;
