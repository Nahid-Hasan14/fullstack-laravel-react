import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://127.0.0.1:8000/api/products";

function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", price: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API, form);
    navigate("/");
  };

  return (
    <div className="card shadow p-4">
      <h3 className="text-center mb-4">➕ Add New Product</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Price ($)</label>
          <input
            type="number"
            className="form-control"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Save Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
