import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../features/products/productsSlice";
import { Link } from "react-router-dom";

const Products = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  if (loading) {
    return <div className="text-center mt-5">Loading products...</div>;
  }
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Products</h2>
      <div className="row">
        {products.map((p) => (
          <div className="col-md-3 mb-4" key={p.id}>
            <div className="card h-100 shadow-sm">
              <img src={p.imageUrl} alt={p.name} className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text text-muted">₹{p.price}</p>
                <Link
                  to={`/products/${p.id}`}
                  className="btn btn-outline-primary w-100"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
