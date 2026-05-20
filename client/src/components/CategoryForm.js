import React from "react";

const CategoryForm = ({ handleSubmit, value, setValue, placeholder = "Enter category name" }) => {
  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center w-full">
      <div className="flex-grow w-full">
        <input
          type="text"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200 bg-gray-50/50 hover:bg-white text-gray-900 font-medium placeholder-gray-400 shadow-sm"
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
        />
      </div>
      <button 
        type="submit" 
        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95 whitespace-nowrap"
      >
        Save Category
      </button>
    </form>
  );
};

export default CategoryForm;
