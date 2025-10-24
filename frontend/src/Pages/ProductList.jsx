import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

// const API = "http://127.0.0.1:8000/api/products";

function ProductList() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/products");

    // console.log(res)
    // console.log(res.data)
    // console.log(res.data.data)
    setProducts(res.data);
  };

  const deleteProduct = async (id) => {
    if (confirm("Are you sure to delete?")) {
      await axios.delete(`${"http://127.0.0.1:8000/api/products"}/${id}`);
      fetchProducts();
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h2 className="text-center mb-4">Product List</h2>
      {products.length === 0 ? (
        <div className="alert alert-info text-center">No products found.</div>
      ) : (
        <table className="table table-bordered table-striped text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price ($)</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>{p.description}</td>
                <td>
                  <Link to={`/product/${p.id}`} className="btn btn-sm btn-info me-2">
                    👁️ View
                  </Link>
                  <Link to={`/edit/${p.id}`} className="btn btn-sm btn-warning me-2">
                    ✏️ Edit
                  </Link>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteProduct(p.id)}
                  >
                    ❌ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ProductList;
