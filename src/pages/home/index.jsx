import About from "./sections/About";
import Hero from "./sections/Hero";
import Industries from "./sections/Industries";
import ProductsCat from "./sections/ProductsCat";

const Home = () => {
  return (
    <div className="flex flex-col gap-30">
    <Hero />
    <ProductsCat />
    <About />
    <Industries />
    </div>
  )
};
export default Home;
