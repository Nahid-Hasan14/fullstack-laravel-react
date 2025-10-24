import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const API = "http://127.0.0.1:8000/api/products";

function ProductView() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`${API}/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product)
    return <div className="text-center mt-5">Loading product...</div>;

  return (
    <div className="card shadow p-4 text-center">
      <h3 className="mb-3">👁️ Product Details</h3>
      <h4>{product.name}</h4>
      <p className="text-muted">💲 {product.price}</p>
      <p>{product.description}</p>
      <div>
        <Link to={`/edit/${product.id}`} className="btn btn-warning me-2">
          ✏️ Edit
        </Link>
        <Link to="/" className="btn btn-secondary">
          ⬅️ Back
        </Link>
      </div>
    </div>
  );
}

export default ProductView;
