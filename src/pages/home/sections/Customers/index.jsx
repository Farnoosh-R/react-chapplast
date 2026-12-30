import SliderCustomers from "../../../../components/shared/sliders/SliderCustomers";
import customer1 from "../../assets/images/customer1.png";
import customer2 from "../../assets/images/customer2.png";
import customer3 from "../../assets/images/customer3.png";
import customer4 from "../../assets/images/customer4.png";
import customer5 from "../../assets/images/customer5.png";
import customer6 from "../../assets/images/customer6.png";

const Customers = () => {
  const slides = [
    {
      id: 1,
      image: customer1,
    },
    {
      id: 2,
      image: customer2,
    },
    {
      id: 3,
      image: customer3,
    },
    {
      id: 4,
      image: customer4,
    },
    {
      id: 5,
      image: customer5,
    },
    {
      id: 6,
      image: customer6,
    },
  ];

  return (
    <section id="customers" className="py-10">
      <div className="app-container">
        <div className="flex flex-col justify-center items-center mb-20">
          <div className="text-[var(--color-primary)]/20 tracking-[15px]">
            Our Customers
          </div>
          <div className="flex gap-1">
            <h2 className="text-[var(--color-green)]">مشتریان وفادار</h2>
            <h2 className="text-[var(--color-primary)]">چاپ پلاست</h2>
          </div>
        </div>
        <SliderCustomers items={slides} />
      </div>
    </section>
  );
};
export default Customers;
