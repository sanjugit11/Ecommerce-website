import axios from "axios";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AuthShoppingPrompt from "../components/AuthShoppingPrompt";
import { useAuth } from "../components/context/auth";

const Home = () => {
  const [auth] = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getProducts = async () => {
    try {
      const { data } = await axios.get(
        `${process.env.REACT_APP_API}/api/v1/product/get-product`
      );
      if (data?.success) {
        setProducts(data.products);
      }
    } catch (error) {
      toast.error("Unable to load products");
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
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
    if (auth?.token) {
      getProducts();
    } else {
      setLoading(false);
    }
  }, [auth?.token]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>EBrand - Easy to buy</title>
        <link rel="canonical" href="http://mysite.com/example" />
      </Helmet>
      {!auth?.token ? (
        <AuthShoppingPrompt />
      ) : (
      <main className="max-w-[85rem] mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            EBrand Electronics
          </h1>
          <p className="mt-2 text-gray-600">
            Easy to buy electronics gadgets, chargers, speakers, and smart
            accessories.
          </p>
        </div>

        {loading ? (
          <p className="text-gray-600">Loading products...</p>
        ) : products.length === 0 ? (
          <div className="border border-dashed border-gray-300 p-8 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              No products yet
            </h2>
            <p className="mt-2 text-gray-600">
              Create a product from the admin dashboard to show it here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product._id}
                className="border border-gray-200 bg-white overflow-hidden"
              >
                <Link
                  to={`/product/${product.slug}`}
                  className="block aspect-[4/3] bg-gray-100"
                >
                  <img
                    src={`${process.env.REACT_APP_API}/api/v1/product/product-photo/${product._id}`}
                    alt={product.name}
                    className="h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </Link>
                <div className="p-4">
                  <Link
                    to={`/product/${product.slug}`}
                    className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-xl font-bold text-gray-900">
                      ${product.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      )}
    </>
  );
};

export default Home;
