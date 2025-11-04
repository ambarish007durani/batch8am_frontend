import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getProductById } from "../features/products/productsSlice";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getProductById(id));
  }, [dispatch, id]);

  if (loading || !product) {
    return <div className="text-center mt-5">Loading product...</div>;
  }

  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6">
          <h3>{product.name}</h3>
          <p className="text-muted">{product.description}</p>
          <h4 className="text-primary">₹{product.price}</h4>
          <button className="btn btn-success mt-3" onClick={() => dispatch()}>
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
