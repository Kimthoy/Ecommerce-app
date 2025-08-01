import React from "react";
import ProductCard from "../pages/product/ProductCard";

function ProductGrid() {
  const products = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      sizes: "+3 Sizes",
      name: 'Wayfair Sleep 10" Medium Cooling Gel Memory Foam Mattress',
      brand: "Wayfair Sleep™",
      price: "265.99",
      oldPrice: "449.99",
      reviews: "21703",
      rating: 4,
      freeShipping: true,
      sale: true,
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      sizes: "+13 Colors",
      name: "Elland HDPE Folding Adirondack Chair (Set of 4)",
      brand: "Loon Peak®",
      price: "560.00",
      oldPrice: "1076.00",
      reviews: "4809",
      rating: 5,
      freeShipping: true,
      sale: true,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      sizes: "+5 Sizes",
      name: 'Wayfair Sleep 10" Medium Memory Foam Mattress',
      brand: "Wayfair Sleep™",
      price: "282.50",
      oldPrice: "449.99",
      reviews: "61743",
      rating: 4,
      freeShipping: true,
      sale: true,
    },
  ];
  return (
    <div className="container my-4">
      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;
