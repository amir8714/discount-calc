import React, { useState } from "react";

export default function DiscountCalculator() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [finalPrice, setFinalPrice] = useState(null);
  const [saved, setSaved] = useState(null);

  const calculateDiscount = () => {
    if (price && discount) {
      const savedAmount = (price * discount) / 100;
      const discounted = price - savedAmount;
      setFinalPrice(discounted.toFixed(2));
      setSaved(savedAmount.toFixed(2));
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)"
      }}
    >
      <div className="card shadow-lg p-4 border-0"
        style={{
          width: "24rem",
          borderRadius: "1.5rem",
          backdropFilter: "blur(10px)",
          background: "rgba(255, 255, 255, 0.9)"
        }}
      >
        <h2 className="text-center fw-bold mb-4" style={{ color: "#2575fc" }}>
          💰Discount Calculator
        </h2>

        {/* Price Input */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Original Price</label>
          <input
            type="number"
            className="form-control form-control-lg rounded-pill"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
          />
        </div>

        {/* Discount Input */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Discount (%)</label>
          <input
            type="number"
            className="form-control form-control-lg rounded-pill"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="Enter discount %"
          />
        </div>

        {/* Button */}
        <button
          onClick={calculateDiscount}
          className="btn btn-lg w-100 text-white fw-bold"
          style={{
            background: "linear-gradient(90deg, #2575fc, #6a11cb)",
            borderRadius: "50px"
          }}
        >
          Calculate
        </button>

        {/* Result */}
        {finalPrice !== null && (
          <div className="mt-4 text-center">
            <p className="text-muted mb-1">Final Price</p>
            <h3 className="fw-bold text-success">₹{finalPrice}</h3>
            <p className="text-danger fw-semibold">You saved ₹{saved}</p>
          </div>
        )}
      </div>
    </div>
  );
}
