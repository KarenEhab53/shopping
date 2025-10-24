import React from "react";
import "./cart.css";
import { MdCancel } from "react-icons/md";
import { FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom"; // ✅ import Link
import img from "../../../assets/image 58.png";

const Cart = ({ isCartOpen, setIsCartOpen, cart, removeFromCart, updateQuantity, clearCart }) => {
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className={`sidebar-cart ${isCartOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <h2>Your Cart ({getTotalItems()})</h2>
        <button className="close-btn" onClick={() => setIsCartOpen(false)} aria-label="Close cart">
          <MdCancel />
        </button>
      </div>

      <div className="sidebar-content">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button className="continue-shopping" onClick={() => setIsCartOpen(false)}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <Link to={`/product/${item.id}`} onClick={() => setIsCartOpen(false)}>
                      {item.image ? (
                        <img src={item.image} alt={item.title} />
                      ) : (
                        <div className="no-image">
                          <img src={img} alt="" />
                        </div>
                      )}
                    </Link>
                  </div>

                  <div className="item-details">
                    <h4 className="item-title">
                      <Link to={`/product/${item.id}`} onClick={() => setIsCartOpen(false)}>
                        {item.title}
                      </Link>
                    </h4>
                    <p className="item-price">EGP {item.price}</p>

                    <div className="quantity-controls">
                      <button
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        className="quantity-btn"
                        onClick={() => {
                          if (item.quantity < item.stock) {
                            updateQuantity(item.id, item.quantity + 1);
                          }
                        }}
                        disabled={item.quantity >= item.stock}
                      >
                        +
                      </button>
                    </div>

                    <p className="item-total">
                      Total: EGP {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <h3>Total: EGP {calculateTotal()}</h3>
              </div>

              <div className="cart-actions">
                <button className="clear-cart-btn" onClick={clearCart}>
                  Clear Cart
                </button>
                <button className="checkout-btn">Proceed to Checkout</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
