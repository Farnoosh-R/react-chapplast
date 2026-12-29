import industry1 from "../../assets/images/industry1.jpg";
import industry4 from "../../assets/images/industry4.jpg";
import industry7 from "../../assets/images/industry7.jpg";
import industry8 from "../../assets/images/industry8.jpg";
import { LuUtensils, LuStore, LuFactory } from "react-icons/lu";

const Industries = () => {
  return (
    <section id="Industries" className="bg-[var(--color-primary)] py-20">
      <div className="app-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="flex flex-col gap-9 px-5 text-white">
            <div>
              <div className="text-[var(--color-white)]/20 tracking-[15px]">
                INDUSTRIES COVERED
              </div>
              <div className="flex gap-1">
                <h2 className="text-[var(--color-green)]">صنایع تحت پوشش</h2>
                <h2>چاپ پلاست</h2>
              </div>
            </div>
            <div className="text-[var(--color-white)]/80 leading-8">
              ما با ارائه انواع محصولات پلاستیکی و بسته‌بندی، نیازهای متنوع
              کسب‌وکارها را پوشش می‌دهیم. از صنایع غذایی تا فروشگاه‌ها و
              مجموعه‌های صنعتی، کیفیت، دوام و تنوع محصولات را متناسب با نیاز هر
              حوزه فراهم می‌کنیم.
            </div>
            <div className="grid grid-cols-3 gap-5 text-[var(--color-white)]/80 text-center">
              <div className="flex flex-col justify-center items-center gap-3 p-3 rounded-2xl border border-dashed border-white/10">
                <LuUtensils color="var(--color-green)" size={24} />
                <div className="font-bold text-white">صنایع غذایی</div>
                <div>محصولات پلاستیکی و بسته‌بندی مناسب مواد غذایی</div>
              </div>
              <div className="flex flex-col justify-center items-center gap-3 p-3 rounded-2xl border border-dashed border-white/10">
                <LuStore color="var(--color-green)" size={24} />
                <div className="font-bold text-white">صنایع فروشگاهی</div>
                <div>محصولات پلاستیکی و بسته‌بندی مناسب مواد غذایی</div>
              </div>
              <div className="flex flex-col justify-center items-center gap-3 p-3 rounded-2xl border border-dashed border-white/10">
                <LuFactory color="var(--color-green)" size={24} />
                <div className="font-bold text-white">صنایع صنعتی</div>
                <div>محصولات پلاستیکی و بسته‌بندی مناسب مواد غذایی</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-3 h-[450px]">
            {/* عکس بالا سمت چپ */}
            <div className="col-start-1 row-start-1 img-holder rounded-2xl overflow-hidden">
              <img
                src={industry4}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>

            {/* عکس پایین سمت چپ */}
            <div className="col-start-1 row-start-2 img-holder rounded-2xl overflow-hidden">
              <img
                src={industry8}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>

            {/* عکس بلند سمت راست */}
            <div className="col-start-2 row-start-1 row-span-2 img-holder rounded-2xl overflow-hidden">
              <img
                src={industry1}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Industries;
