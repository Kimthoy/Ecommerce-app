import React from "react";

function HeroSection() {
  return (
    <div className="container my-5 d-flex align-items-center justify-content-between">
      {/* Text Section */}
      <div className="col-md-6">
        <h1 className="fw-bold">Wide range of building materials</h1>
        <p className="text-muted">
          Find all the construction materials, tools, and accessories you need
          for your projects.
        </p>
        <button className="btn btn-primary btn-lg mt-3">Shop Now</button>
      </div>

      {/* Hero Image */}
      <div className="col-md-5">
        <img
          src="https://images.unsplash.com/photo-1581090700227-4c4f50b5d53e?w=800"
          alt="Construction"
          className="img-fluid rounded"
        />
      </div>
    </div>
  );
}

export default HeroSection;
