import React, { useState } from "react";
import { useParams } from "react-router-dom";
import productData from "../data/Products.json";
 import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
 import WhereToVoteIcon from '@mui/icons-material/WhereToVote';
 import AssuredWorkloadIcon from '@mui/icons-material/AssuredWorkload';
 import redimgbg from "../assets/image/background/green.webp"

const ProductPage = () => {
  const { title } = useParams(); // URL se title milega
  const product = productData.products.find(
    (p) => p.title.toLowerCase() === decodeURIComponent(title).toLowerCase()
  );

  // if product not found
  if (!product) {
    return (
      <div className="text-center mt-20 text-red-500 text-xl">
        Product not found
      </div>
    );
  }

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [backgroundPosition, setBackgroundPosition] = useState("50% 50%");
  const [showZoom, setShowZoom] = useState(false);

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setBackgroundPosition(`${x}% ${y}%`);
  };

  const handleAddToCart = () => {
    alert(`${product.title} added to cart!`);
  };

  return (
    <div className="main-bg-light">
      <div className="bg-light p-6 mx-auto">
        <div className="aspida-max-w flex flex-col md:flex-row gap-8">
          {/* Left - Sticky Product Images */}
          <div className="md:w-1/2 flex flex-col justify-center sm:items-unset sm:justify-start">
            <div className="sticky top-24">
              <div className="relative">
                {showZoom && (
                  <div
                    className="zoomproduct absolute z-10 top-0 right-[-48vw] xl:right-[-580px] w-[400px] lg:w-[550px] hidden md:block h-[400px] border border-[#017F80] rounded-lg bg-no-repeat shadow-lg"
                    style={{
                      backgroundImage: `url(${selectedImage})`,
                      backgroundSize: "200%",
                      backgroundPosition,
                    }}
                  />
                )}
                <div
                  className="product-img relative border border-[#017F80] rounded-lg overflow-hidden"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setShowZoom(true)}
                  onMouseLeave={() => setShowZoom(false)}
                >
                  <img
                    src={selectedImage}
                    alt={product.title}
                    className="rounded-lg w-full object-cover transition-transform duration-300"
                  />
                </div>

                {/* Thumbnails */}
                <div className="flex gap-2 mt-4">
                  {product?.images?.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`Thumbnail ${index}`}
                      className={`w-20 h-20 object-cover rounded cursor-pointer border-2 ${
                        selectedImage === img
                          ? "border-[#017F80]"
                          : "border-transparent"
                      } transition duration-200 hover:opacity-80`}
                      onClick={() => setSelectedImage(img)}
                    />
                  ))}
                </div>


                <div className="mt-5 relative border-1 border-dashed border-[#017F80] p-3 max-w-lg rounded-lg overflow-hidden">
                  <img src={redimgbg} alt="" className="absolute z-[-10px] opacity-20 w-[80px] top-[-21px] left-[-19px]" />
                  <div className="flex justify-around items-start">
                    <div className="text-center flex flex-col items-center justify-center">
                      <div className="bg-[#E5F9F8] p-[15px] rounded-full">
                        <VerifiedUserIcon className="w-[30px] text-[#017F80]"/>
                      </div>
                     <h2>Authentic Products</h2>
                    </div>
                    <div className="text-center flex flex-col items-center justify-center">
                      <div className="bg-[#E5F9F8] p-[15px] rounded-full">
                        <WhereToVoteIcon className="w-[30px] text-[#017F80] rotate-180"/>
                      </div>
                     <h2>Quality Checked</h2>
                    </div>
                    <div className="text-center flex flex-col items-center justify-center">
                      <div className="bg-[#E5F9F8] p-[15px] rounded-full">
                        <AssuredWorkloadIcon className="w-[30px] text-[#017F80]"/>
                      </div>
                     <h2>Secure Payment</h2>
                    </div>
                    
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Product Details */}
          <div className="flex flex-col md:w-1/2">
            <h1 className="text-2xl font-bold">{product.title}</h1>

           <div className="overflow-x-auto mt-8 mb-5">
           <table className="min-w-full text-left ">
             <tbody>
               <tr className="bg-[#E5F9F8]">
                 <td className="px-4 py-2  font-bold">Brand Name:</td>
                 <td className="px-4 py-2">{product.brandname}</td>
               </tr>
               <tr className="">
                 <td className="px-4 py-2 font-bold">Composition :</td>
                 <td className="px-4 py-2 ">{product.composition}</td>
               </tr>
               <tr className="bg-[#E5F9F8]">
                 <td className="px-4 py-2 font-bold">Manufacturer:</td>
                 <td className="px-4 py-2"> {product.manufacturer}</td>
               </tr>
               <tr className="">
                 <td className="px-4 py-2 font-bold">Form:</td>
                 <td className="px-4 py-2 ">{product.form}</td>
               </tr>
               <tr className="bg-[#E5F9F8]">
                 <td className="px-4 py-2 font-bold">Storage:</td>
                 <td className="px-4 py-2 "> {product.storage}</td>
               </tr>
             </tbody>
           </table>
          </div>


            {/* <div className="mt-[20px]">
              <p>
                <span className="font-bold"> Brand Name:</span>{" "}
                {product.brandname}
              </p>
              <p>
                <span className="font-bold">Composition :</span>{" "}
                {product.composition}
              </p>
              <p>
                <span className="font-bold">Manufacturer:</span>{" "}
                {product.manufacturer}
              </p>
              <p>
                <span className="font-bold">Form:</span> {product.form}
              </p>
              <p>
                <span className="font-bold">Storage:</span> {product.storage}
              </p>
            </div> */}

            <div className="flex items-center text-center gap-3 mt-4">
              <span className="text-3xl font-bold">₹{product.price}</span>
              <span className="line-through text-gray-500">
                ₹{product.oldPrice}
              </span>
              <span className="text-green-600">Save {product.discount}%</span>
            </div>
            <p>(Inclusive of all taxes)</p>

            <div className="contact-compare flex gap-4 w-full">
              <button
                onClick={handleAddToCart}
                className="mt-6 px-6 py-3 bg-[#017F80] text-white rounded-lg w-[50%] hover:bg-[#025f5f] transition"
              >
                Contact Now
              </button>
              <button
                onClick={handleAddToCart}
                className="mt-6 px-6 py-3 bg-[#017F80] text-white rounded-lg w-[50%] hover:bg-[#025f5f] transition"
              >
                Compare
              </button>
            </div>

            {/* Extra Info */}
            <div className="mt-4 text-gray-600 text-sm">
              <p>🌍 Free shipping worldwide</p>
              <p>🔒 100% Secured Payment</p>
            </div>

            {/* Description Section */}
            <div className="mt-12 product-description">
              <h2 className="text-xl font-bold mb-2 bg-[#E5F9F8]">
                Description for {product.title}{" "}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>

              <h2 className="text-xl font-bold mb-2 bg-[#E5F9F8]">Directions for Use</h2>
              <li className="text-gray-700 leading-relaxed">
                {product.uses.join(", ")}
              </li>

              <h2 className="text-xl font-bold mb-2 bg-[#E5F9F8]">Key Dosage</h2>
              <p className="text-gray-700 leading-relaxed">{product.dosage}</p>
            </div>
            {/* Benefits */}
            {product.benefits && product.benefits.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mt-6 bg-[#E5F9F8]">Benefits</h2>
                <ul className="list-disc list-inside mt-2 text-gray-700">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx}>{benefit}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
