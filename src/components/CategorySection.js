import React from "react";

function CategorySection() {
  const categories = [
    {
      name: "Bricks & Blocks",
      img: "https://images.unsplash.com/photo-1595245774227-b3c24b2c9e3a?w=500",
    },
    {
      name: "Building Materials",
      img: "https://images.unsplash.com/photo-1581093588401-9f1b9f3e6f42?w=500",
    },
    {
      name: "Tools & Equipment",
      img: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=500",
    },
    {
      name: "Safety Gear",
      img: "https://images.unsplash.com/photo-1602928328936-5f3f99e5df8c?w=500",
    },
  ];

  return (
    <div className="container my-5">
      <h3 className="mb-4">Shop by Category</h3>
      <div className="row">
        {categories.map((cat, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card shadow-sm">
              <img src={cat.img} className="card-img-top" alt={cat.name} />
              <div className="card-body text-center">
                <h6>{cat.name}</h6>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategorySection;
