import Button from "../../../../components/shared/Button";
import factory5 from "../../assets/images/factory5.jpg";
import product3 from "../../assets/images/product3.jpg";
import factory2 from "../../assets/images/product2.jpg";
import { LuBadgeCheck, LuShieldCheck } from "react-icons/lu";
import { FaStar } from "react-icons/fa";

const About = () => {
  return (
    <section id="About" className="bg-[var(--color-gray)]/10 py-20">
      <div className="app-container">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <div className="flex gap-5">
              <div className="img-holder w-60 h-70 rounded-2xl shadow-2xl">
                <img src={product3} className="" alt="factory" />
              </div>
              <div className="flex items-center gap-5 mb-10">
                <div className="flex">
                  <div className="text-5xl font-bold text-[var(--color-primary)]">
                    500
                  </div>
                  <div className="text-5xl font-bold text-[var(--color-green)]">
                    +
                  </div>
                </div>
                <div className="text-lg text-[var(--color-primary)]/70">
                  مشتریان وفادار
                </div>
              </div>
            </div>
            <div>
              <div className="img-holder w-80  rounded-4xl mr-40 -mt-36 ">
                <img
                  src={factory5}
                  className="border-4 border-white rounded-4xl"
                  alt="factory"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div>
              <div className="text-[var(--color-primary)]/20 tracking-[15px]">
                ABOUT CHAPPLAST
              </div>
              <div className="flex gap-1">
                <h2 className="text-[var(--color-green)]">کیفیت ماندگار،</h2>
                <h2>حاصل نوآوری در صنعت چاپ</h2>
              </div>
            </div>
            <div className="text-[var(--color-primary-beta)] text-lg leading-10">
              ما در مسیر تولید و چاپ انواع محصولات پلاستیکی، با تکیه بر تجهیزات
              پیشرفته، دانش فنی و نیروی انسانی متخصص، تلاش می‌کنیم محصولاتی
              باکیفیت و متناسب با نیاز کسب‌وکارها ارائه دهیم. هدف ما ایجاد ارزش،
              جلب اعتماد مشتریان و ساخت همکاری‌های ماندگار است.
            </div>
            <div className="flex justify-between">
              <div>
                <div className="flex flex-col gap-3 my-7">
                  <div className="flex items-center gap-2">
                    <LuBadgeCheck color="var(--color-green)" size={25} />
                    <div className="">
                      استفاده از تکنولوژی پیشرفته چاپ
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <LuBadgeCheck color="var(--color-green)" size={25} />
                    <div className="">
                      بهره‌گیری از نیروی انسانی متخصص
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <LuBadgeCheck color="var(--color-green)" size={25} />
                    <div className="">
                      کنترل کیفیت دقیق در تمام مراحل تولید
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <LuBadgeCheck color="var(--color-green)" size={25} />
                    <div className="">
                      تعهد به زمان‌بندی و تحویل سفارشات
                    </div>
                  </div>
                </div>
                <Button variant="glow" size="lg">
                  درباره کارخانه چاپ پلاست
                </Button>
              </div>
              <div className="flex flex-col h-fit items-center overflow-hidden text-center bg-[var(--color-gray)]/10 rounded-4xl p-7">
                <div
                  className="inline-block text-[clamp(100px,16vw,100px)] font-black leading-none"
                  style={{
                    backgroundImage: `url(${product3})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                    "--from": "translateY(100px)",
                  }}
                >
                  4.9
                </div>
                <div className="flex gap-1">
                  <FaStar className="text-yellow-500" size={15} />
                  <FaStar className="text-yellow-500" size={15} />
                  <FaStar className="text-yellow-500" size={15} />
                  <FaStar className="text-yellow-500" size={15} />
                  <FaStar className="text-yellow-500" size={15} />
                </div>
                <div className="text-[var(--color-primary)]/60 mt-2">
                  امتیاز کیفیت و رضایت مشتریان
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
