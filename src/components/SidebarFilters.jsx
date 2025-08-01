import React from "react";

function SidebarFilters() {
  const filterSections = [
    "Bedroom Furniture",
    "Kitchen & Dining",
    "Office Furniture",
    "Entry & Mudroom",
    "Outdoor & Patio",
    "Small Spaces",
  ];

  return (
    <div className="p-3 border-end">
      <h6 className="fw-bold">Category</h6>
      <ul className="list-unstyled">
        {filterSections.map((section, index) => (
          <li key={index} className="mb-2">
            <a href="/" className="text-dark text-decoration-none">
              {section}
            </a>
          </li>
        ))}
      </ul>

      <hr />
      <h6>Special Offers</h6>
      <div>
        <input type="checkbox" /> On Sale
      </div>
      <div>
        <input type="checkbox" /> Fast Delivery
      </div>

      <hr />
      <h6>Price Per Item</h6>
      <div>
        <input type="radio" name="price" /> Under $100
      </div>
      <div>
        <input type="radio" name="price" /> $100 - $500
      </div>
      <div>
        <input type="radio" name="price" /> $500+
      </div>
    </div>
  );
}

export default SidebarFilters;
