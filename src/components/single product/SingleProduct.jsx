import React, { useEffect, useState } from "react";
import './singleproduct.css';
import axiosInstance from "../../api";
import img1 from '../../assets/img1.png';
import img2 from '../../assets/img2.png';
import img3 from '../../assets/img3.png';
import { TbShoppingBagPlus } from "react-icons/tb";
import { AiFillHeart, AiOutlineHeart, AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FaMinus, FaPlus } from "react-icons/fa";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Autoplay } from 'swiper/modules';
import DropDown from "./Dropdown product/DropDown";
import RelatedProduct from "./related/RelatedProduct";
import { useParams } from "react-router-dom";
import { useCart } from "../../Context/CartContext";

const images = [img1, img2, img3, img2, img2];

const SingleProduct = () => {
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState(images[0]);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [favorites, setFavorites] = useState([]);
  
  const { id } = useParams();
  const { addToCart, updateQuantity, cart, removeFromCart } = useCart();

  // Helper: get current quantity from cart
  const qty = (pid) => {
    const item = cart.find((p) => p.id === pid);
    return item?.quantity || 0;
  };

  // Increment product quantity
  const increment = (prod) => {
    const currentQty = qty(prod.id);
    if (currentQty < prod.stock) {
      if (currentQty === 0) {
        addToCart({ ...prod, selectedColor, selectedSize }, 1);
      } else {
        updateQuantity(prod.id, currentQty + 1);
      }
    }
  };

  // Decrement product quantity
  const decrement = (prod) => {
    const currentQty = qty(prod.id);
    if (currentQty > 1) {
      updateQuantity(prod.id, currentQty - 1);
    } else if (currentQty === 1) {
      removeFromCart(prod.id);
    }
  };

  // Fetch product
  useEffect(() => {
    axiosInstance
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log("Axios error:", err));
  }, [id]);

  // Favorites
  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavs);
  }, []);

  const toggleFavorite = (productId) => {
    const updatedFavs = favorites.includes(productId)
      ? favorites.filter((fid) => fid !== productId)
      : [...favorites, productId];
    setFavorites(updatedFavs);
    localStorage.setItem("favorites", JSON.stringify(updatedFavs));
  };

  return (
    <div className="singleproduct">
      <div className="item">
        {/* Images */}
        <div className="images">
          <div className="mainimage">
            <img src={mainImage} alt="Main Product" />
          </div>
          <div className="subimage">
            <Swiper
              spaceBetween={10}
              slidesPerView={3}
              navigation
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              modules={[Navigation, Autoplay]}
              className="subimage-swiper"
            >
              {images.map((img, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={img}
                    onClick={() => setMainImage(img)}
                    alt={`Thumbnail ${index}`}
                    className={mainImage === img ? "active-thumbnail" : ""}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Product Details */}
        {product && (
          <div className="product" key={product.id}>
            <div className="tags">
              {product.tags.map((tag, index) => (
                <div key={index} className="tag-button">{tag}</div>
              ))}
            </div>

            <p className="category">{product.category} - {product.collection}</p>
            <h1 className="title">{product.title}</h1>

            <div className="price">
              <h4>Price: {product.price} EGP</h4>
              <s>{product.originalPrice} EGP</s>
            </div>

            {/* Rating */}
            <div className="rating">
              {Array.from({ length: 5 }, (_, i) =>
                i < product.rating ? (
                  <AiFillStar key={i} color="#FFD700" />
                ) : (
                  <AiOutlineStar key={i} color="#ccc" />
                )
              )}
            </div>

            {/* Sizes */}
            <div className="size">Size:
              {product.sizes.map((size, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSize(size)}
                  className={selectedSize === size ? "selected-size" : ""}
                >
                  {size}
                </button>
              ))}
            </div>

            {/* Colors */}
            <div className="colors">Colors:
              {product.colors.map((color, index) => (
                <div
                  key={index}
                  title={color.name}
                  className={`color-circle ${selectedColor === color.hex ? "selected" : ""}`}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => setSelectedColor(color.hex)}
                ></div>
              ))}
            </div>

            {/* Info */}
            <div className="info">
              <p><TbShoppingBagPlus /> Only {product.stock} in stock</p>
              {product.discountInfo && <button>{product.discountInfo}</button>}
            </div>

            {/* Add to Cart */}
            <div className="addtocart">
              <div className="quantity-control">
                <button
                  onClick={(e) => { e.preventDefault(); decrement(product); }}
                  disabled={qty(product.id) === 0}
                >
                  <FaMinus />
                </button>
                <span>{qty(product.id)}</span>
                <button
                  onClick={(e) => { e.preventDefault(); increment(product); }}
                  disabled={qty(product.id) >= product.stock}
                >
                  <FaPlus />
                </button>
              </div>

              <button
                className="cart"
                onClick={() => addToCart({ ...product, selectedColor, selectedSize }, 1)}
              >
                Add to Cart
              </button>

              {favorites.includes(product.id)
                ? <AiFillHeart color="red" onClick={() => toggleFavorite(product.id)} />
                : <AiOutlineHeart onClick={() => toggleFavorite(product.id)} />}
            </div>
          </div>
        )}
      </div>

      <DropDown />
      <RelatedProduct />
    </div>
  );
};

export default SingleProduct;
