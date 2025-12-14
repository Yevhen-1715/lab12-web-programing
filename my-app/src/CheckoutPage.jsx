import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "./redux/cart/cart.actions";

/* =======================
   VALIDATION SCHEMA
======================= */
const CheckoutSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(2, "Мінімум 2 символи")
    .max(50, "Максимум 50 символів")
    .required("Повне ім'я є обов'язковим"),

  email: Yup.string()
    .email("Невірний формат email")
    .required("Email є обов'язковим"),

  phone: Yup.string()
    .matches(/^\+?3?8?0\d{9}$/, "Телефон у форматі +380XXXXXXXXX")
    .required("Телефон є обов'язковим"),

  zipCode: Yup.string()
    .matches(/^\d{5}$/, "Індекс має складатися з 5 цифр")
    .required("Поштовий індекс є обов'язковим"),

  address: Yup.string()
    .min(10, "Адреса повинна бути не менше 10 символів")
    .required("Адреса є обов'язковою"),
});

/* =======================
   HELPER: SAFE PRICE
======================= */
const getItemPrice = (item) =>
  Number(item.price ?? item.expense ?? item.cost ?? 0);

/* =======================
   COMPONENT
======================= */
const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  // якщо кошик порожній
  if (!cartItems || cartItems.length === 0) {
    return (
      <div style={{ padding: "40px", textAlign: "center", minHeight: "80vh" }}>
        <h2>🛒 Кошик порожній</h2>
        <p>Додайте товари, щоб перейти до оформлення.</p>
        <button onClick={() => navigate("/catalog")}>
          Перейти до каталогу
        </button>
      </div>
    );
  }

  // total
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + getItemPrice(item) * item.quantity,
    0
  );

  const initialValues = {
    fullName: "",
    email: "",
    phone: "",
    zipCode: "",
    address: "",
  };

  const handleSubmit = (values, { setSubmitting }) => {
    console.log("Дані замовлення:", values);
    console.log("Товари:", cartItems);

    dispatch(clearCart());
    setSubmitting(false);
    navigate("/success");
  };

  return (
    <div
      style={{
        display: "flex",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
        gap: "40px",
      }}
    >
      {/* LEFT: FORM */}
      <div style={{ flex: 2 }}>
        <h3>👤 Деталі доставки</h3>

        <Formik
          initialValues={initialValues}
          validationSchema={CheckoutSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form style={{ display: "grid", gap: "15px" }}>
              <div>
                <label>Повне ім'я *</label>
                <Field name="fullName" style={{ padding: "10px", width: "100%" }} />
                <ErrorMessage name="fullName" component="div" style={{ color: "red" }} />
              </div>

              <div>
                <label>Email *</label>
                <Field name="email" type="email" style={{ padding: "10px", width: "100%" }} />
                <ErrorMessage name="email" component="div" style={{ color: "red" }} />
              </div>

              <div>
                <label>Телефон *</label>
                <Field name="phone" style={{ padding: "10px", width: "100%" }} />
                <ErrorMessage name="phone" component="div" style={{ color: "red" }} />
              </div>

              <div>
                <label>Поштовий індекс *</label>
                <Field name="zipCode" style={{ padding: "10px", width: "100%" }} />
                <ErrorMessage name="zipCode" component="div" style={{ color: "red" }} />
              </div>

              <div>
                <label>Адреса *</label>
                <Field
                  as="textarea"
                  name="address"
                  style={{ padding: "10px", width: "100%", minHeight: "80px" }}
                />
                <ErrorMessage name="address" component="div" style={{ color: "red" }} />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  padding: "15px",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "1.1em",
                  marginTop: "20px",
                  cursor: "pointer",
                }}
              >
                {isSubmitting
                  ? "Обробка..."
                  : `Оформити замовлення на ${totalAmount.toFixed(2)} грн`}
              </button>
            </Form>
          )}
        </Formik>
      </div>

      {/* RIGHT: SUMMARY */}
      <div
        style={{
          flex: 1,
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
          height: "fit-content",
        }}
      >
        <h4>🛒 Деталі вашого замовлення</h4>
        <hr />

        {cartItems.map((item, index) => (
          <div
            key={item.id || index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px 0",
            }}
          >
            <span>
              {item.name || item.title} (x{item.quantity})
            </span>
            <span>
              {(getItemPrice(item) * item.quantity).toFixed(2)} грн
            </span>
          </div>
        ))}

        <hr />

        <div
          style={{
            fontWeight: "bold",
            fontSize: "1.4em",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>ВСЬОГО:</span>
          <span style={{ color: "#dc3545" }}>
            {totalAmount.toFixed(2)} грн
          </span>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
