import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import AuthShoppingPrompt from "../components/AuthShoppingPrompt";
import { useAuth } from "../components/context/auth";

const FakePay = () => {
  const [auth] = useAuth();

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
        <title>EBrand - fake payment</title>
      </Helmet>
      <main className="max-w-2xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="border border-gray-200 p-6">
          <p className="text-sm font-medium text-blue-600">Demo checkout</p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Fake Pay
          </h1>
          <p className="mt-4 text-gray-600">
            This is a fake payment page for testing the ecommerce checkout
            flow. No real payment will be collected.
          </p>

          <div className="mt-8 rounded bg-gray-100 p-4 text-sm text-gray-700">
            <p>Card number: 4242 4242 4242 4242</p>
            <p>Expiry: 12/30</p>
            <p>CVV: 123</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              className="bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
            >
              Continue Shopping
            </Link>
            <Link
              to="/cart"
              className="border border-gray-300 px-5 py-3 font-medium text-gray-800 hover:bg-gray-100"
            >
              Back to Cart
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};

export default FakePay;
