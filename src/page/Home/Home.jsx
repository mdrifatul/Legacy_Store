import Banner from "../../components/Banner";
import BestSeller from "../../components/BestSeller";
import CustomerReview from "../../components/CustomerReview";
import Feature from "../../components/Feature";
import Footer from "../../components/Footer";
import NewsLetter from "../../components/NewsLetter";
import Products from "../../components/Products";
import SpecialOffer from "../../components/SpecialOffer";
import WhyChooseUs from "../../components/WhyChooseUs";

const Home = () => {
  return (
    <>
      <Banner />
      <Feature />
      <Products />
      <BestSeller />
      <SpecialOffer />
      <WhyChooseUs />
      <CustomerReview />
      <NewsLetter />
      <Footer />
    </>
  );
};

export default Home;
