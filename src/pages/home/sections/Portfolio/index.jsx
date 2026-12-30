import SliderCustomers from "../../../../components/shared/sliders/SliderCustomers";
import SliderPortfolio from "../../../../components/shared/sliders/SliderPortfolio";
import portfolio1 from "../../assets/images/portfolio1.jpg";
import portfolio2 from "../../assets/images/portfolio2.jpg";
import portfolio3 from "../../assets/images/portfolio3.jpg";
import portfolio4 from "../../assets/images/portfolio4.jpg";
import portfolio5 from "../../assets/images/portfolio5.jpg";
import portfolio6 from "../../assets/images/portfolio6.jpg";
import portfolio7 from "../../assets/images/portfolio7.jpg";
import portfolio8 from "../../assets/images/portfolio8.jpg";
import portfolio9 from "../../assets/images/portfolio9.jpg";
import portfolio10 from "../../assets/images/portfolio10.jpg";
import portfolio11 from "../../assets/images/portfolio11.jpg";
import portfolio12 from "../../assets/images/portfolio12.jpg";
import portfolio13 from "../../assets/images/portfolio13.jpg";
import portfolio14 from "../../assets/images/portfolio14.jpg";
import portfolio15 from "../../assets/images/portfolio15.jpg";
import portfolio16 from "../../assets/images/portfolio16.jpg";

const Portfolio = () => {
  const slides = [
    {
      id: 1,
      image: portfolio1,
      title: "بسته‌بندی مواد غذایی",
      des: "تولید انواع بسته‌بندی با چاپ اختصاصی و کیفیت بالا",
    },
    {
      id: 2,
      image: portfolio2,
      title: "پاکت‌های بسته‌بندی اختصاصی",
      des: "تولید بسته‌بندی‌های شفاف با قابلیت چاپ اختصاصی",
    },
    {
      id: 3,
      image: portfolio3,
      title: "نایلون فروشگاهی چاپی",
      des: "طراحی و تولید نایلون‌های تبلیغاتی و فروشگاهی",
    },
    {
      id: 4,
      image: portfolio4,
      title: "رول‌های بسته‌بندی",
      des: "چاپ اختصاصی روی رول‌های پلاستیکی",
    },
    {
      id: 5,
      image: portfolio5,
      title: "پاکت‌های بسته‌بندی اختصاصی",
      des: "تولید بسته‌بندی‌های شفاف با قابلیت چاپ اختصاصی",
    },
    {
      id: 6,
      image: portfolio6,
      title: "بسته‌بندی مواد غذایی",
      des: "تولید انواع بسته‌بندی با چاپ اختصاصی و کیفیت بالا",
    },
    {
      id: 7,
      image: portfolio7,
      title: "نایلون فروشگاهی چاپی",
      des: "طراحی و تولید نایلون‌های تبلیغاتی و فروشگاهی",
    },
    {
      id: 8,
      image: portfolio8,
      title: "رول‌های بسته‌بندی",
      des: "چاپ اختصاصی روی رول‌های پلاستیکی",
    },
    {
      id: 9,
      image: portfolio9,
      title: "پاکت‌های بسته‌بندی اختصاصی",
      des: "بسته‌بندی اختصاصی محصولات با تنوع در ابعاد و طرح چاپ",
    },
    {
      id: 10,
      image: portfolio10,
      title: "بسته‌بندی شفاف",
      des: "تولید بسته‌بندی‌های شفاف با قابلیت چاپ اختصاصی",
    },
    {
      id: 11,
      image: portfolio11,
      title: "بسته‌بندی شفاف",
      des: "تولید بسته‌بندی‌های شفاف با قابلیت چاپ اختصاصی",
    },
    {
      id: 12,
      image: portfolio12,
      title: "بسته‌بندی شفاف",
      des: "تولید بسته‌بندی‌های شفاف با قابلیت چاپ اختصاصی",
    },
    {
      id: 13,
      image: portfolio13,
      title: "بسته‌بندی شفاف",
      des: "تولید بسته‌بندی‌های شفاف با قابلیت چاپ اختصاصی",
    },
    {
      id: 14,
      image: portfolio14,
      title: "بسته‌بندی شفاف",
      des: "تولید بسته‌بندی‌های شفاف با قابلیت چاپ اختصاصی",
    },
    {
      id: 15,
      image: portfolio15,
      title: "بسته‌بندی شفاف",
      des: "تولید بسته‌بندی‌های شفاف با قابلیت چاپ اختصاصی",
    },
    {
      id: 16,
      image: portfolio16,
      title: "بسته‌بندی شفاف",
      des: "تولید بسته‌بندی‌های شفاف با قابلیت چاپ اختصاصی",
    },
  ];

  return (
    <section id="customers" className="bg-[var(--color-gray)]/10 py-20">
      <div className="app-container">
        <div className="flex flex-col justify-center items-center mb-20">
          <div className="text-[var(--color-primary)]/20 tracking-[15px]">
            Our Works
          </div>
          <div className="flex gap-1">
            <h2 className="text-[var(--color-green)]">
              حاصل همکاری با مشتریان
            </h2>
            <h2 className="text-[var(--color-primary)]">چاپ پلاست</h2>
          </div>
        </div>
        <SliderPortfolio items={slides} />
      </div>
    </section>
  );
};
export default Portfolio;
