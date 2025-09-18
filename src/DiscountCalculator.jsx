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
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "22rem" }}>
        <h3 className="text-center mb-4">Discount Calculator</h3>

        <div className="mb-3">
          <label className="form-label">Original Price</label>
          <input
            type="number"
            className="form-control"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Discount (%)</label>
          <input
            type="number"
            className="form-control"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="Enter discount %"
          />
        </div>

        <button
          onClick={calculateDiscount}
          className="btn btn-primary w-100"
        >
          Calculate
        </button>

        {finalPrice !== null && (
          <div className="mt-4 text-center">
            <p className="mb-1 text-muted">Final Price:</p>
            <h4 className="text-success">₹{finalPrice}</h4>
            <p className="text-danger">You saved ₹{saved}</p>
          </div>
        )}
      </div>
    </div>
  );
}
