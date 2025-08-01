import React from "react";

function PopularProducts() {
  const products = [
    {
      name: "Concrete Mix",
      price: "$50",
      img: "https://images.unsplash.com/photo-1581090700227-4c4f50b5d53e?w=400",
    },
    {
      name: "Safety Helmet",
      price: "$15",
      img: "https://images.unsplash.com/photo-1624300629496-7c145640f68b?w=400",
    },
    {
      name: "Paint Bucket",
      price: "$30",
      img: "https://images.unsplash.com/photo-1593552070890-18bff5c6f567?w=400",
    },
    {
      name: "Tool Set",
      price: "$120",
      img: "https://images.unsplash.com/photo-1581091226825-0f36c3e46f0b?w=400",
    },
  ];

  return (
    <div className="container my-5">
      <h3 className="mb-4">Recommended Products</h3>
      <div className="row">
        {products.map((p, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card shadow-sm text-center">
              <img src={p.img} className="card-img-top" alt={p.name} />
              <div className="card-body">
                <h6>{p.name}</h6>
                <p className="fw-bold text-primary">{p.price}</p>
                <button className="btn btn-outline-primary btn-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PopularProducts;
