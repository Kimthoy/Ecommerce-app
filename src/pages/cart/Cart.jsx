import React from "react";

function Cart({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">🛒 Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {cartItems.map((item, index) => (
              <li
                className="list-group-item d-flex justify-content-between"
                key={index}
              >
                {item.name} - ${item.price}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <h4>Total: ${total}</h4>
          <button className="btn btn-success mt-3">Checkout ✅</button>
        </>
      )}
    </div>
  );
}

export default Cart;
