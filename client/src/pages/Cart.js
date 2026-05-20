import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AuthShoppingPrompt from "../components/AuthShoppingPrompt";
import { useAuth } from "../components/context/auth";

const Cart = () => {
  const [auth] = useAuth();
  const [cart, setCart] = useState([]);

  const saveCart = (nextCart) => {
    setCart(nextCart);
    localStorage.setItem("cart", JSON.stringify(nextCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;

    saveCart(
      cart.map((item) =>
        item._id === productId ? { ...item, cartQuantity: quantity } : item
      )
    );
  };

  const removeItem = (productId) => {
    saveCart(cart.filter((item) => item._id !== productId));
    toast.success("Product removed from cart");
  };

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.cartQuantity,
    0
  );

  useEffect(() => {
    if (auth?.token) {
      setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
    }
  }, [auth?.token]);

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

  return (
    <>
      <Helmet>
        <title>EBrand - cart</title>
      </Helmet>
      <main className="max-w-[85rem] mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Cart</h1>

        {cart.length === 0 ? (
          <p className="mt-6 text-gray-600">Your cart is empty.</p>
        ) : (
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-4 border border-gray-200 p-4 sm:flex-row sm:items-center"
                >
                  <div className="h-24 w-24 bg-gray-100">
                    <img
                      src={`${process.env.REACT_APP_API}/api/v1/product/product-photo/${item._id}`}
                      alt={item.name}
                      className="h-full w-full object-cover"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-semibold text-gray-900">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                      ${item.price}
                    </p>
                  </div>
                  <input
                    type="number"
                    min="1"
                    value={item.cartQuantity}
                    onChange={(event) =>
                      updateQuantity(item._id, Number(event.target.value))
                    }
                    className="w-20 border border-gray-300 px-3 py-2"
                  />
                  <button
                    type="button"
                    onClick={() => removeItem(item._id)}
                    className="bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <aside className="border border-gray-200 p-4">
              <h2 className="text-xl font-semibold text-gray-900">Summary</h2>
              <div className="mt-4 flex justify-between text-gray-700">
                <span>Total</span>
                <span className="font-bold text-gray-900">
                  ${total.toFixed(2)}
                </span>
              </div>
              <Link
                to="/fake-pay"
                className="mt-6 block bg-blue-600 px-5 py-3 text-center font-medium text-white hover:bg-blue-700"
              >
                Checkout
              </Link>
            </aside>
          </div>
        )}
      </main>
    </>
  );
};

export default Cart;
