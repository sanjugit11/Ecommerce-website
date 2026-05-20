import axios from "axios";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import AuthShoppingPrompt from "../components/AuthShoppingPrompt";
import { useAuth } from "../components/context/auth";

const ProductDetails = () => {
  const { slug } = useParams();
  const [auth] = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const addToCart = () => {
    if (!auth?.token) {
      toast.error("Please log in to add products to cart");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const exists = cart.find((item) => item._id === product._id);
    const nextCart = exists
      ? cart.map((item) =>
          item._id === product._id
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        )
      : [...cart, { ...product, cartQuantity: 1 }];

    localStorage.setItem("cart", JSON.stringify(nextCart));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success("Product added to cart");
  };

  useEffect(() => {
    const getProduct = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.REACT_APP_API}/api/v1/product/get-product/${slug}`
        );
        if (data?.success) {
          setProduct(data.product);
        }
      } catch (error) {
        toast.error("Unable to load product details");
      } finally {
        setLoading(false);
      }
    };

    if (auth?.token) {
      getProduct();
    } else {
      setLoading(false);
    }
  }, [auth?.token, slug]);

  if (!auth?.token) {
    return (
      <>
        <Helmet>
          <title>EBrand - login required</title>
        </Helmet>
        <AuthShoppingPrompt />
      </>
    );
  }

  if (loading) {
    return (
      <main className="max-w-[85rem] mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-gray-600">Loading product...</p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="max-w-[85rem] mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-gray-600">Product not found.</p>
      </main>
    );
  }

  return (
    <>
      <Helmet>
        <title>{product.name} - EBrand</title>
      </Helmet>
      <main className="max-w-[85rem] mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Link to="/" className="text-sm font-medium text-blue-600">
          Back to products
        </Link>

        <section className="mt-6 grid gap-8 lg:grid-cols-2">
          <div className="bg-gray-100">
            <img
              src={`${process.env.REACT_APP_API}/api/v1/product/product-photo/${product._id}`}
              alt={product.name}
              className="h-full max-h-[680px] w-full object-contain"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-blue-600">
              {product.category?.name}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              {product.name}
            </h1>
            <p className="mt-4 text-3xl font-bold text-gray-900">
              ${product.price}
            </p>
            <p className="mt-6 whitespace-pre-line text-gray-700">
              {product.description}
            </p>

            <div className="mt-6 space-y-2 text-sm text-gray-600">
              <p>Available quantity: {product.quantity}</p>
              <p>
                Shipping:{" "}
                {product.shipping ? "Available" : "Not available"}
              </p>
            </div>

            <button
              type="button"
              onClick={addToCart}
              className="mt-8 bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
            >
              Add to Cart
            </button>
          </div>
        </section>
      </main>
    </>
  );
};

export default ProductDetails;
