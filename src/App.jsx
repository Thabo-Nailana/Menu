import React, { useState } from "react";
import items from "./data";
const allCategories = ["all", ...new Set(items.map((item) => item.category))];

const App = () => {
  const [menuItems, setMenuItems] = useState(items);
  const [categories, setCategories] = useState(allCategories);

  const filterItems = (category) => {
    if (category === "all") {
      setMenuItems(items);
      return;
    }
    setMenuItems(items.filter((item) => item.category === category));
  };
  return (
    <section className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* title */}
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          menu
        </h2>
        {/* category buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => {
            return (
              <button
                className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition cursor-pointer"
                onClick={() => filterItems(category)}
                key={category}
                type="button"
              >
                {category}
              </button>
            );
          })}
        </div>
        {/* menu items */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => {
            const { id, title, price, img, desc } = item;
            return (
              <div
                className="bg-white rounded-xl shadow-md overflow-hidden"
                key={id}
              >
                <img
                  className="w-full h-48 object-cover"
                  src={img}
                  alt={title}
                />
                <div className="p-5">
                  <div className="flex justify-between items-baseline mb-2">
                    <h2 className="font-semibold text-lg text-gray-800">
                      {title}
                    </h2>
                    <span className="text-indigo-600 font-bold">${price}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default App;
