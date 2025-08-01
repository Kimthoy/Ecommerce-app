import React from "react";

function Products({ addToCart }) {
  const furnitureItems = [
    {
      id: 1,
      name: "Modern Sofa",
      price: 500,
      img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600",
    },
    {
      id: 2,
      name: "Wooden Dining Table",
      price: 800,
      img: "https://images.unsplash.com/photo-1616628182504-c49b7d1c2c2a?w=600",
    },
    {
      id: 3,
      name: "Office Chair",
      price: 150,
      img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
    },
    {
      id: 4,
      name: "Queen Bed",
      price: 700,
      img: "https://images.unsplash.com/photo-1600607688906-4d25be16d71e?w=600",
    },
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🛋 Our Furniture Collection</h2>
      <div className="row">
        {furnitureItems.map((item) => (
          <div className="col-md-3 mb-4" key={item.id}>
            <div className="card h-100">
              <img src={item.img} className="card-img-top" alt={item.name} />
              <div className="card-body text-center">
                <h5>{item.name}</h5>
                <p>${item.price}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart 🛒
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
