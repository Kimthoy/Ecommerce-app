import React from "react";
import SidebarFilters from "../../components/SidebarFilters";
import ProductGrid from "../../components/ProductGrid";

function FurniturePage() {
  return (
    <div className="container-fluid mt-4">
      <div className="row">
        {/* Left Sidebar */}
        <div className="col-md-3 col-lg-2">
          <SidebarFilters />
        </div>

        {/* Right Content */}
        <div className="col-md-9 col-lg-10">
          <ProductGrid />
        </div>
      </div>
    </div>
  );
}

export default FurniturePage;
