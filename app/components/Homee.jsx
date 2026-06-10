import Footer from "./Footer";
import Faq from "./Faq";
import WhyChooseUs from './WhyChooseUs'
import CustomProduct from './CustomProduct'
import Locate from './Locate'
import WhatCustom from './WhatCustom'
import WhyBrand from './WhyBrand'
import BestProduct from './BestProduct'
import Hero from './Hero'
import Navbar from './Navbar'
import WhyCustomProduct from './WhyCustomProduct'
import OfferSection from './OfferSection'
export default function Homee() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyCustomProduct />
      <WhatCustom />
      <CustomProduct />
      <BestProduct />
      <WhyChooseUs />
      <Locate />
      <WhyBrand />
      <Faq />
      <OfferSection />
      <Footer />
    </>
  );
}