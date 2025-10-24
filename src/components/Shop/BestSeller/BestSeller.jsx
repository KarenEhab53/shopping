import React, { useEffect, useState } from "react";
import './bestseller.css';
import axiosInstance from '../../../api';
import img from '../../../assets/image 58.png';
import { Link } from "react-router-dom";
import { CiBookmarkPlus } from "react-icons/ci";
import { FaArrowRightLong, FaMinus, FaPlus } from "react-icons/fa6";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import { RiHeartsLine } from "react-icons/ri";
import { useCart } from "../../../Context/CartContext";

const BestSeller = () => {
  const [products, setProducts] = useState([]);
  const { addToCart, updateQuantity, cart } = useCart();

  const increment = (product) => {
    const currentItem = cart.find(item => item.id === product.id);
    const currentQty = currentItem?.quantity || 0;
    if (currentQty < product.stock) {
      if (currentItem) {
        updateQuantity(product.id, currentQty + 1);
      } else {
        addToCart(product, 1);
      }
    }
  };

  const decrement = (product) => {
    const currentItem = cart.find(item => item.id === product.id);
    if (currentItem) {
      if (currentItem.quantity > 1) {
        updateQuantity(product.id, currentItem.quantity - 1);
      } else {
        updateQuantity(product.id, 0); // remove from cart
      }
    }
  };

  const getQuantity = (id) => {
    const item = cart.find(p => p.id === id);
    return item?.quantity || 0;
  };

  useEffect(() => {
    axiosInstance.get("/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("Failed to load products:", error);
      });
  }, []);

  const filterAndSlice = (condition, limit = 7) =>
    products.filter(condition).slice(0, limit);

  const renderCards = (items, seeMoreLink) => (
    <div className="cards">
      {items.map((product) => {
        const qty = getQuantity(product.id);
        return (
          <Link to={`/product/${product.id}`} className="product-link" key={product.id}>
            <div className="product-card">
              {product.tags && <span className="badge">{product.tags}</span>}
              <img src={img} alt={product.title} className="product-image" />
              <p className="type">{product.category} • {product.collection}</p>
              <h3 className="name">{product.title}</h3>

              {/* Rating stars */}
              <div className="stars">
                {[...Array(5)].map((_, i) => {
                  const rating = product.rating;
                  if (rating >= i + 1) return <FaStar key={i} className="star-icon filled" />;
                  else if (rating > i && rating < i + 1) return <FaStarHalfAlt key={i} className="star-icon half" />;
                  else return <FaRegStar key={i} className="star-icon empty" />;
                })}
              </div>

              {/* Color dots */}
              <div className="colors">
                {product.colors?.map((color, i) => (
                  <span key={i} className="color-dot" style={{ backgroundColor: color.hex }}></span>
                ))}
              </div>

              <div className="line"></div>
              <div className="price">
                <span className="new">{product.currency} {product.price}</span>
                {product.originalPrice && (
                  <span className="old">{product.currency} {product.originalPrice}</span>
                )}
              </div>

              {product.stock > 0 && <div className="delivery">🚚 Free Delivery</div>}

              {/* Hover controls */}
              <div className="hover-controls">
                <button
                  onClick={(e) => { e.preventDefault(); decrement(product); }}
                  disabled={qty === 0}
                >
                  <FaMinus />
                </button>
                <span>{qty}</span>
                <button
                  onClick={(e) => { e.preventDefault(); increment(product); }}
                  disabled={qty >= product.stock}
                >
                  <FaPlus />
                </button>
              </div>
            </div>
          </Link>
        );
      })}

      {/* See More card */}
      <Link to={seeMoreLink} className="product-link">
        <div className="product-card see-more-card">
          <CiBookmarkPlus /> See More
        </div>
      </Link>
    </div>
  );

  return (
    <div className="best-seller">
      <h1 className="title">Best Sellers <span><RiHeartsLine /></span></h1>
      {renderCards(
        filterAndSlice(item => item.tags?.includes("Best Seller")),
        "/collection"
      )}

      <h1 className="title">Women <span><RiHeartsLine /></span></h1>
      {renderCards(
        filterAndSlice(item => item.gender?.toLowerCase() === "women"),
        "/collection?gender=women"
      )}

      <h1 className="title">Men <span><RiHeartsLine /></span></h1>
      {renderCards(
        filterAndSlice(item => item.gender?.toLowerCase() === "men"),
        "/collection?gender=men"
      )}

      <h1 className="title">Kids <span><RiHeartsLine /></span></h1>
      {renderCards(
        filterAndSlice(item => item.gender?.toLowerCase() === "kids"),
        "/collection?gender=kids"
      )}

      <Link to="/collection">
        <h1 className="title cursor">View all <span><FaArrowRightLong /></span></h1>
      </Link>
    </div>
  );
};

export default BestSeller;
