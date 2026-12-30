import About from "./sections/About";
import Cta from "./sections/Cta";
import Customers from "./sections/Customers";
import Hero from "./sections/Hero";
import Industries from "./sections/Industries";
import Portfolio from "./sections/Portfolio";
import ProductsCat from "./sections/ProductsCat";
import Statistics from "./sections/Statistics";

const Home = () => {
  return (
    <div className="flex flex-col ">
    <Hero />
    <ProductsCat />
    <About />
    <Statistics />
    <Industries />
    <Portfolio />
    <Cta />
    <Customers />
    </div>
  )
};
export default Home;
