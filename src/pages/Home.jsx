import React from "react";
import Footer from "../components/Footer";
import Slider from "../components/Slider";
import Header from "../components/Header";
// import Header2 from "../components/Header2";
import Line from "../components/Line";
import Testimonial from "../components/Testimonial";
import Experience from "../components/Experience";
import FeaturedItems from "../components/FeaturedItems";
import ProductPage from "../components/ProductPage";
import Whatsapp from "../components/Whatsapp";

const Home = () => {
  return (
    <div>
      <Header />
      {/* <Hero /> */}
      <Slider />
      <Experience />
      <Testimonial />
      <ProductPage />
      <Line />
      <FeaturedItems />
      <Footer />
      <Whatsapp />
    </div>
  );
};

export default Home;
