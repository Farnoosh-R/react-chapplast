import Button from "../../../../components/shared/Button";
import factory from "../../assets/images/factory.png";
import { PiMedal } from "react-icons/pi";
// import { LuMoveLeft } from "react-icons/lu";
// import { FaLongArrowAltLeft } from "react-icons/fa";
// import { GoArrowLongLeft } from "react-icons/go";
import machine from "../../assets/images/machine.png";

const Hero = () => {
  return (
    <section id="hero" className="">
      <div
        className="relative min-h-screen bg-cover bg-center bg-no-repeat pb-10"
        style={{ backgroundImage: `url(${factory})` }}
      >
        {/* White Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-white via-white/80 via-30% to-transparent to-65%" />

        {/* Content */}
        <div className="app-container relative z-10">
          <div className="flex flex-col gap-25">
            <div className="grid grid-cols-1 items-center lg:grid-cols-2 pt-40">
              <div className="flex flex-col gap-10">
                <div>
                  <h1>تولید و چاپ حرفه ای</h1>
                  <div className="flex gap-2">
                    <h1>محصولات</h1>
                    <h1 className="text-[var(--color-green)]">پلاستیکی</h1>
                  </div>
                </div>
                <div className="text-lg text-[var(--color-primary-beta)]">
                  <div>تولید کننده انواع نایلون و نایلکس تبلیغاتی</div>
                  <div>فیلم های بسته بندی و محصولات سفارشی</div>
                </div>
                <div className="flex gap-2">
                  <Button variant="primary" size="lg">
                    مشاهده محصولات
                  </Button>
                  <Button variant="glow" size="lg">
                    ارتباط با واحد پشتیبانی
                  </Button>
                </div>
              </div>

              <div>1</div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-5">
              <div className="flex flex-col gap-5 col-span-2 bg-[var(--color-primary)] rounded-2xl p-5">
                <div className="text-white ">
                  <h1 className="">20+</h1>
                  <div>سال سابقه و تجربه</div>
                </div>
                <div className="flex flex-col gap-3 text-white/70">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[var(--color-green)]"></div>
                    <div>تولید تخصصی محصولات پلاستیکی</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[var(--color-green)]"></div>
                    <div>متعهد به کیفیت و رضایت مشتری</div>
                  </div>
                </div>
              </div>
              <div className="col-span-2 bg-[var(--color-white)] rounded-2xl p-5">
                <div className="flex justify-between mb-13">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="text-lg font-bold">
                        کیفیت، اصل اساسی تولید ماست
                      </div>
                      <div className="text-[var(--color-primary)]/60">
                        نظارت بر کیفیت در تمام مراحل تولید
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-[var(--color-green)]"></div>
                        <div>کیفیت مواد اولیه</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-[var(--color-green)]"></div>
                        <div>دقت و وضوح چاپ</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <PiMedal color="var(--color-green)" size={40} />
                  </div>
                </div>
                <div className="flex gap-2 items-center font-bold text-zinc-500">
                  <div>GMP</div>
                  <div className="w-1 h-1 rounded-full bg-[var(--color-green)]"></div>
                  <div>HACCP</div>
                  <div className="w-1 h-1 rounded-full bg-[var(--color-green)]"></div>
                  <div>clean label</div>
                  <div className="w-1 h-1 rounded-full bg-[var(--color-green)]"></div>
                  <div>ISO</div>
                </div>
              </div>
              <div className="flex flex-col gap-10 justify-center items-center col-span-3 bg-[var(--color-white)] rounded-2xl">
                <div className="flex gap-3 items-center font-bold">
                  <div className="text-[var(--color-green)]">آماده‌سازی</div>
                  <div className="w-18 h-px bg-[var(--color-green)]/50"></div>
                  <div>چاپ</div>
                  <div className="w-18 h-px bg-[var(--color-green)]/50"></div>
                  <div>برش و دوخت</div>
                </div>
                <div className="flex items-center gap-10">
                  <div className="flex flex-col gap-2">
                    <div className="font-bold">کنترل کیفیت محصول نهایی</div>
                    <div className="font-bold">رعایت استانداردهای تولید</div>
                  </div>
                  <div>
                    <div className="overflow-hidden w-70">
                      <img
                        src={machine}
                        className="object-cover w-full h-full"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
