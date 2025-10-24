import React, { useEffect, useState } from "react";
import './collection.css';
import axiosInstance from "../../api";
import { Link, useLocation } from "react-router-dom";
import img from '../../assets/image 60.png';
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { RiHeartsLine } from "react-icons/ri";
import { useCart } from "../../Context/CartContext";

const Collection = () => {
  const [products, setProducts] = useState([]);
  const location = useLocation();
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

  const [filters, setFilters] = useState({
    gender: "All",
    category: "All",
    size: "All",
    color: "All",
    price: "All",
  });

  // --- Read query parameters from URL ---
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const genderParam = params.get("gender");
    if (genderParam) {
      const formattedGender =
        genderParam.charAt(0).toUpperCase() + genderParam.slice(1).toLowerCase();
      setFilters(prev => ({ ...prev, gender: formattedGender }));
    }
  }, [location.search]);

  useEffect(() => {
    axiosInstance.get("/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("Failed to load products:", error);
      });
  }, []);

  // --- Filter products ---
  const filteredProducts = products.filter(product => {
    const genderMatch = filters.gender === "All" || product.gender?.toLowerCase() === filters.gender.toLowerCase();
    const categoryMatch = filters.category === "All" || product.category?.toLowerCase() === filters.category.toLowerCase();
    const sizeMatch = filters.size === "All" || (product.sizes?.includes(filters.size));
    const colorMatch = filters.color === "All" || product.colors?.some(c => c.name.toLowerCase() === filters.color.toLowerCase());
    return genderMatch && categoryMatch && sizeMatch && colorMatch;
  });

  // --- Sort products ---
  const sortedProducts = [...filteredProducts];
  if (filters.price === "Low to High") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (filters.price === "High to Low") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  // --- Pagination ---
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 15;
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = sortedProducts.slice(indexOfFirst, indexOfLast);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // --- Get dropdown options dynamically ---
  const getFilteredOptions = (key) => {
    const genderFiltered = filters.gender === "All" ? products : products.filter(p => p.gender?.toLowerCase() === filters.gender.toLowerCase());
    if (key === "sizes") {
      return Array.from(new Set(genderFiltered.flatMap(p => p.sizes || [])));
    }
    if (key === "colors") {
      return Array.from(new Set(genderFiltered.flatMap(p => (p.colors || []).map(c => c.name))));
    }
    const values = genderFiltered.map(p => p[key]);
    return Array.from(new Set(values)).filter(Boolean);
  };

  const genderOptions = ["Gender", ...Array.from(new Set(products.map(p => p.gender)))];
  const categoryOptions = ["Category", ...getFilteredOptions("category")];
  const sizeOptions = ["Sizes", ...getFilteredOptions("sizes")];
  const colorOptions = ["Colors", ...getFilteredOptions("colors")];
  const priceOptions = ["Sort by", "Low to High", "High to Low"];

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value,
      ...(name === "gender" && { category: "All", size: "All", color: "All" })
    }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      gender: "All",
      category: "All",
      size: "All",
      color: "All",
      price: "All",
    });
    setCurrentPage(1);
  };

  return (
    <div className="collection">
      <div className="filteration">
        <div className="title">
          <h1>{filters.gender} {filters.category !== "All" ? `/ ${filters.category}` : "Trendora Collection"}</h1>
        </div>

        {/* Filters */}
        <div className="filters">
          <select name="gender" value={filters.gender} onChange={handleFilterChange}>
            {genderOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>

          <select name="category" value={filters.category} onChange={handleFilterChange}>
            {categoryOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>

          <select name="size" value={filters.size} onChange={handleFilterChange}>
            {sizeOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>

          <select name="color" value={filters.color} onChange={handleFilterChange}>
            {colorOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>

          <select name="price" value={filters.price} onChange={handleFilterChange}>
            {priceOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>

          <button className="clear-button" onClick={handleClearFilters}>Clear Filters</button>
        </div>
      </div>

      {/* Product Cards */}
      <div className="cards">
        {currentProducts.map((product) => {
          const qty = getQuantity(product.id); // ✅ get quantity per product
          return (
            <Link to={`/product/${product.id}`} className="product-link" key={product.id}>
              <div className="product-card">
                {product.tags?.length > 0 && (
                  <span className="badge">{product.tags.join(", ")}</span>
                )}
                <img src={img} alt={product.title} className="product-image" />
                <p className="type">{product.category} • {product.collection}</p>
                <h3 className="name">{product.title}</h3>
                <div className="stars">
                  {[...Array(5)].map((_, i) => {
                    const rating = product.rating;
                    if (rating >= i + 1) return <FaStar key={i} className="star-icon filled" />;
                    else if (rating > i && rating < i + 1) return <FaStarHalfAlt key={i} className="star-icon half" />;
                    else return <FaRegStar key={i} className="star-icon empty" />;
                  })}
                </div>
                <div className="colors">
                  {product.colors.map((color, i) => (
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
      </div>

      {/* Pagination */}
      <div className="pagination">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={currentPage === index + 1 ? "active" : ""}
            onClick={() => paginate(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Collection;
