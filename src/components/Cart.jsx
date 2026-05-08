import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = ({ cart = [], setCart }) => {
  const navigate = useNavigate();
  const img_url = "https://mutukuryan.alwaysdata.net/static/images/";

  // Increase quantity
  const increaseQty = (cartId) => {
    const updated = cart.map(item =>
      item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  // Decrease quantity - remove if reaches 0
  const decreaseQty = (cartId) => {
    const updated = cart.map(item =>
      item.cartId === cartId ? { ...item, quantity: item.quantity - 1 } : item
    ).filter(item => item.quantity > 0);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  // Remove single item
  const removeFromCart = (cartId) => {
    const updated = cart.filter(item => item.cartId !== cartId);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  // Clear entire cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  // Total price
  const total = cart.reduce((sum, item) =>
    sum + Number(item.product_cost) * item.quantity, 0
  );

  return (
    <div className="cart-page container mt-4">
      <h2 className="cart-title">
        Your Cart
        <span className="cart-title-count">
          {cart.length} item{cart.length !== 1 ? 's' : ''}
        </span>
      </h2>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>🛒 Your cart is empty.</p>
          <button
            className="btn btn-outline-secondary mt-3"
            onClick={() => navigate('/')}>
            Browse Designs
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.cartId} className="cart-item">

                {/* Product Image */}
                <img
                  src={img_url + item.product_photo}
                  alt={item.product_name}
                  className="cart-item-img"
                />

                {/* Product Details */}
                <div className="cart-item-details">
                  <span className="cart-item-category">
                    {item.category?.replace(/_/g, ' ')}
                  </span>
                  <h5 className="cart-item-name">{item.product_name}</h5>
                  <p className="cart-item-desc">
                    {item.product_description.slice(0, 60)}...
                  </p>
                  <p className="cart-item-price">
                    Ksh {Number(item.product_cost).toLocaleString()} each
                  </p>
                </div>

                {/* Quantity and Actions */}
                <div className="cart-item-right">

                  {/* Quantity Controls */}
                  <div className="cart-qty-controls">
                    <button
                      className="cart-qty-btn"
                      onClick={() => increaseQty(item.cartId)}>
                      +
                    </button>
                    <span className="cart-qty-num">{item.quantity}</span>
                    <button
                      className="cart-qty-btn"
                      onClick={() => decreaseQty(item.cartId)}>
                      −
                    </button>
                  </div>

                  {/* Subtotal */}
                  <p className="cart-item-subtotal">
                    Ksh {(Number(item.product_cost) * item.quantity).toLocaleString()}
                  </p>

                  {/* Remove Button */}
                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(item.cartId)}>
                    Remove
                  </button>

                </div>
              </div>
            ))}
          </div>

          {/* Cart Footer */}
          <div className="cart-footer">
            <button className="cart-clear" onClick={clearCart}>
              Clear Cart
            </button>
            <div className="cart-total">
              <span>Total:</span>
              <strong>Ksh {total.toLocaleString()}</strong>
            </div>
            <button
              className="cart-checkout"
              onClick={() => navigate('/makepayment', { state: { cart, total } })}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;