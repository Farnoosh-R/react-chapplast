import {
  LuShoppingBag,
  LuApple,
  LuLayers,
  LuLockKeyhole,
  LuPackage,
  LuShrink,
  LuShoppingBasket,
} from "react-icons/lu";

const ProductsCat = () => {
  return (
    <section id="products-cat">
      <div className="app-container">
        <div className="flex flex-col justify-center items-center mb-20">
          <div className="text-[var(--color-primary)]/20 tracking-[15px]">
            Our Products
          </div>
          <div className="flex gap-1">
            <h2 className="text-[var(--color-green)]">محصولات</h2>
            <h2 className="text-[var(--color-primary)]">چاپ پلاست</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 place-items-center gap-7">
          <div className="flex flex-col justify-between items-center gap-5 shadow-xl rounded-2xl p-5">
            <LuShoppingBag color="var(--color-green)" size={25} />
            <h4>کیسه پلاستیک</h4>
            <div className="text-[var(--color-primary)]/60">
              انواع کیسه پلاستیکی باکیفیت و مقاوم، مناسب بسته‌بندی، حمل و
              نگهداری محصولات در مصارف مختلف.
            </div>
          </div>
          <div className="flex flex-col justify-between items-center gap-5 shadow-xl rounded-2xl p-5">
            <LuApple color="var(--color-green)" size={25} />
            <h4>پاکت میوه</h4>
            <div className="text-[var(--color-primary)]/60">
              انواع کیسه پلاستیکی باکیفیت و مقاوم، مناسب بسته‌بندی، حمل و
              نگهداری محصولات در مصارف مختلف.
            </div>
          </div>
          <div className="flex flex-col justify-between items-center gap-5 shadow-xl rounded-2xl p-5">
            <LuLayers color="var(--color-green)" size={25} />
            <h4>پلاستیک سلفون</h4>
            <div className="text-[var(--color-primary)]/60">
              انواع کیسه پلاستیکی باکیفیت و مقاوم، مناسب بسته‌بندی، حمل و
              نگهداری محصولات در مصارف مختلف.
            </div>
          </div>
          <div className="flex flex-col justify-between items-center gap-5 shadow-xl rounded-2xl p-5">
            <LuLockKeyhole color="var(--color-green)" size={25} />
            <h4>زیپ کیپ</h4>
            <div className="text-[var(--color-primary)]/60">
              انواع کیسه پلاستیکی باکیفیت و مقاوم، مناسب بسته‌بندی، حمل و
              نگهداری محصولات در مصارف مختلف.
            </div>
          </div>
          <div className="flex flex-col justify-between items-center gap-5 shadow-xl rounded-2xl p-5">
            <LuPackage color="var(--color-green)" size={25} />
            <h4>نایلون شیرینگ</h4>
            <div className="text-[var(--color-primary)]/60">
              انواع کیسه پلاستیکی باکیفیت و مقاوم، مناسب بسته‌بندی، حمل و
              نگهداری محصولات در مصارف مختلف.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ProductsCat;
