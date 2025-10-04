import React, { useState } from "react";
import productsData from "../data/Products.json";

const AllProduct = () => {
  // ✅ Products array JSON se lo
  const products = productsData.products;

  // ✅ Saari unique categories JSON se nikal lo
  const categories = [...new Set(products.map((p) => p.category))];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });

  // ✅ Toggle category selection
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // ✅ Filter products safely (title used instead of name)
  const filteredProducts = products.filter((product) => {
    const productTitle = product.title || ""; // fallback in case title missing

    const matchesSearch = productTitle
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const matchesPrice =
      (priceRange.min === "" || product.price >= Number(priceRange.min)) &&
      (priceRange.max === "" || product.price <= Number(priceRange.max));

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // ✅ Clear filters
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
    setPriceRange({ min: "", max: "" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Left Sidebar */}
      <div className="lg:col-span-1">
        <aside className="space-y-6 sticky top-0 z-10">
          {/* Search */}
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold mb-2">Search</h3>
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-[#017F80] rounded-md px-3 py-2 text-sm"
            />
          </div>

          {/* Price Filter */}
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold mb-2">Filter by Price</h3>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={priceRange.min}
                onChange={(e) =>
                  setPriceRange({ ...priceRange, min: e.target.value })
                }
                className="w-1/2 border border-[#017F80] rounded-md px-2 py-1 text-sm"
              />
              <input
                type="number"
                placeholder="Max"
                value={priceRange.max}
                onChange={(e) =>
                  setPriceRange({ ...priceRange, max: e.target.value })
                }
                className="w-1/2 border border-[#017F80] rounded-md px-2 py-1 text-sm"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold mb-2">Filter by Category</h3>
            <div className="space-y-1 max-h-40 overflow-y-auto">
              {categories.map((cat, idx) => (
                <label key={idx} className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                    className="mr-2"
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={clearFilters}
            className="w-full bg-gray-200 py-2 rounded-md text-sm hover:bg-gray-300"
          >
            Clear Filters
          </button>
        </aside>
      </div>

      {/* Right Product Grid */}
      <main className="lg:col-span-3">
        {filteredProducts.length === 0 ? (
           <img src="src/assets/image/loader/product_not_found2.png" alt="" />
          // <p className="text-center text-gray-500">
          //   No products found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white myFadeup group shadow-md rounded-xl overflow-hidden relative flex flex-col hover:border hover:border-[#017F80]"
              >
                {/* Image */}
                <div className="w-full relative h-65 flex items-center justify-center overflow-hidden">
                  <img
                    src={p.images[0]} // ✅ first image from array
                    alt={p.title}
                    className="w-[100%] h-[100%] w-full object-contain p-3 group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Discount Badge */}
                  {p.bestseller && (
                    <span className="absolute z-[99] top-2 left-2 bg-[#00A098] text-white text-xs font-semibold p-2 rounded-[15px_0_15px_0]">
                      Best Seller
                    </span>
                  )}
                  <span className="absolute z-[99] bottom-3 right-3 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                    {p.discount}% Off
                  </span>
                </div>

                {/* Content */}
                <div className="px-4 pb-4 flex flex-col flex-grow">
                  <h3 className="font-semibold text-sm mt-2">{p.title}</h3>
                  <div className="mt-2">
                    <span className="text-red-500 line-through text-xs">
                      ₹{p.oldPrice}
                    </span>
                    <span className="text-[#017F80] text-base font-bold ml-2">
                      ₹{p.price}
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 w-full">
                    <button className="mt-6 px-6 py-2 bg-[#017F80] text-white rounded-lg w-[50%] hover:bg-[#025f5f] transition">
                      Add
                    </button>
                    <button className="mt-6 px-6 py-2 bg-[#017F80] text-white rounded-lg w-[50%] hover:bg-[#025f5f] transition">
                      Compare
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AllProduct;
