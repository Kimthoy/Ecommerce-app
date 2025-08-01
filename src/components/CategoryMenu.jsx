import React from "react";

function CategoryMenu() {
  const categories = [
    "Furniture",
    "Outdoor",
    "Bedding & Bath",
    "Rugs",
    "Decor",
    "Lighting",
    "Organization",
    "Kitchen",
    "Baby & Kids",
    "Home Improvement",
    "Appliances",
    "Pet",
    "Holiday",
  ];

  return (
    <div className="bg-light py-2 border-bottom">
      <div className="container d-flex flex-wrap gap-3">
        {categories.map((cat, index) => (
          <a
            key={index}
            href="/"
            className="text-dark text-decoration-none small"
          >
            {cat}
          </a>
        ))}
      </div>
    </div>
  );
}

export default CategoryMenu;
