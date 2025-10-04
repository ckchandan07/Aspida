import React from "react";
import { Link } from "react-router-dom";
import Underline from "../assets/image/underline/underline.svg";
import productData from "../data/Products.json";


const FeaturedItems = () => {
  // Shuffle products and take 4 random items
  const getRandomProducts = (arr, count) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random()); // shuffle
    return shuffled.slice(0, count); // take first 'count' items
  };


  const randomProducts = getRandomProducts(productData.products, 4);

  return (
    <section className="myFadeup py-12 bg-white sm:py-16 lg:py-20">
      <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <div className="max-w-md mx-auto text-center">
          <h2 className="under-line text-2xl font-bold text-gray-900 sm:text-3xl">
            Our featured items
            <img src={Underline} alt="" />
          </h2>
          <p className="mt-4 text-base font-normal leading-7 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus
            faucibus massa dignissim tempus.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 mt-10 lg:mt-16 lg:gap-4 lg:grid-cols-4">
          {randomProducts.map((item) => (
            <div
              key={item.id}
              className="relative flex flex-col justify-between group shadow-[0px_6px_24px_0px_rgba(0,0,0,0.05),_0px_0px_0px_1px_rgba(0,0,0,0.08)] rounded-xl p-4 sm:p-6 hover:border hover:border-[#017F80]"
            >
              {/* Image */}
              <div className="relative overflow-hidden w-full h-45 sm:h-56 md:h-64 lg:h-60 xl:h-72 mx-auto rounded-lg">
                <img
                  className="object-cover w-full h-full transition-all duration-300 group-hover:scale-110"
                  src={item.images[0]}
                  alt={item.title}
                />
                <span className="absolute z-[99] bottom-0 right-0 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}% Discount
                    </span>
              </div>

              {item.bestseller && (
                <span className="absolute z-[99] top-2 left-2 bg-[#00A098] text-white text-xs font-semibold p-2 rounded-[15px_0_15px_0]">
                  Best Seller
                </span>
              )}

              <div className="flex items-start justify-between mt-4 space-x-4">
                <div>
                  <h3 className="text-xs font-bold text-gray-900 sm:text-sm md:text-base">
                    <Link
                      to={`/productdetails/${item.id}`}
                      title={item.title}
                      className="relative"
                    >
                      {item.title}
                      <span
                        className="absolute inset-0"
                        aria-hidden="true"
                      ></span>
                    </Link>
                  </h3>
                </div>

                <div className="text-right">
                  <p className="text-xs font-bold text-gray-900 sm:text-sm md:text-base">
                    {item.price}
                  </p>
                  {item.oldPrice && (
                    <del className="mt-0.5 text-xs sm:text-sm font-bold text-gray-500">
                      {item.oldPrice}
                    </del>
                  )}
                </div>
              </div>
              <div className="w-full text-center bg-[#017F80] text-white py-2 my-4 rounded-lg hover:bg-[#025f5f] transition-colors duration-300">
                <button>Read More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedItems;
