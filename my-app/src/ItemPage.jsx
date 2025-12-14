// src/ItemPage.jsx

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "./redux/cart/cart.actions";
import { getProducts } from "./api";

// 🔹 Безпечне отримання ціни
const getItemPrice = (item) =>
  Number(item?.expense ?? item?.price ?? 0);

const ItemPage = () => {
  const { itemId } = useParams();
  const dispatch = useDispatch();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await getProducts({});

        // 🔹 SAFE: завжди масив
        const productsArray = Array.isArray(response)
          ? response
          : response?.products || [];

        const foundItem = productsArray.find(
          (p) => String(p.id) === String(itemId)
        );

        setItem(foundItem || null);
      } catch (error) {
        console.error("Помилка завантаження товару:", error);
        setItem(null);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [itemId]);

  const handleAddToCart = () => {
    if (item) {
      dispatch(addItem(item));
    }
  };

  // 🔄 Loading
  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "100px" }}>
        Завантаження деталей товару...
      </div>
    );
  }

  // ❌ Not found
  if (!item) {
    return (
      <div style={{ textAlign: "center", padding: "100px" }}>
        Товар не знайдено.
      </div>
    );
  }

  const price = getItemPrice(item);

  return (
    <div className="item-page-container">
      <h1>{item.title}</h1>

      <div
        className="item-details-content"
        style={{ display: "flex", gap: "30px" }}
      >
        {/* 🖼 IMAGE */}
        <div className="item-image-box">
          <img
            src={
              item.imgUrl
                ? `/images/${item.imgUrl}`
                : "/images/placeholder.jpg"
            }
            alt={item.title}
            style={{ maxWidth: "300px" }}
          />
        </div>

        {/* ℹ INFO */}
        <div
          className="item-info-box"
          style={{ background: "#333", padding: "20px", color: "#fff" }}
        >
          <div className="price-box">
            <h2>Ціна: {price.toFixed(2)} грн</h2>
          </div>

          <div className="description-box">
            <h3>Опис</h3>
            <p>{item.description || "Опис відсутній."}</p>
          </div>

          <button
            onClick={handleAddToCart}
            style={{
              backgroundColor: "green",
              color: "white",
              padding: "10px 20px",
              border: "none",
              cursor: "pointer",
              marginTop: "15px",
            }}
          >
            Додати в кошик
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemPage;
