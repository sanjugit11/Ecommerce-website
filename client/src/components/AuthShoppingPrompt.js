import React from "react";
import { Link } from "react-router-dom";

const AuthShoppingPrompt = () => {
  return (
    <main className="max-w-[85rem] mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-2xl border border-gray-200 bg-white p-8 text-center">
        <p className="text-sm font-medium text-blue-600">EBrand</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Sign up or log in to start shopping
        </h1>
        <p className="mt-4 text-gray-600">
          Create an account or log in first, then you can browse products, add
          items to your cart, and checkout.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/register"
            className="bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Sign Up
          </Link>
          <Link
            to="/login"
            className="border border-gray-300 px-6 py-3 font-medium text-gray-800 hover:bg-gray-100"
          >
            Log In
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AuthShoppingPrompt;
