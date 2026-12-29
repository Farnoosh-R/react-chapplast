import { useEffect, useState } from "react";
import { FiMap } from "react-icons/fi";
import { GiHamburgerMenu } from "react-icons/gi";
import MenuItem from "./MenuItem.jsx";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/logo.png";
// import Button from "../../shared/Button/index.jsx";
import { FaPhone } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";

const menuData = [
  {
    label: "صفحه اصلی",
    path: "/",
  },
  {
    label: "کالکشن ها",
    children: [
      {
        label: "کلاسیک",
        path: "/collections/classic",
      },
      {
        label: "عشق",
        path: "/collections/love",
      },
      {
        label: "ماه تولد",
        path: "/collections/birth-month",
      },
      {
        label: "گل",
        path: "/collections/flower",
      },
      {
        label: "مروارید",
        path: "/collections/pearl",
      },
      {
        label: "ماه و خورشید",
        path: "/collections/moon-and-sun",
      },
      {
        label: "پروانه",
        path: "/collections/butterfly",
      },
    ],
  },
  {
    label: "فروشگاه",
    children: [
      {
        label: "زنانه",
        path: "/shop/women",
        children: [
          { label: "انگشتر", path: "/shop/women/ring" },
          { label: "پلاک", path: "/shop/women/pendant" },
          { label: "دستبند", path: "/shop/women/bracelet" },
          { label: "زنجیر", path: "/shop/women/chain" },
          { label: "ست", path: "/shop/women/sets" },
          { label: "گردنبند", path: "/shop/women/necklace" },
          { label: "گوشواره", path: "/shop/women/earring" },
        ],
      },
      {
        label: "مردانه",
        path: "/shop/men",
        children: [
          { label: "انگشتر", path: "/shop/men/ring" },
          { label: "پلاک", path: "/shop/men/pendant" },
          { label: "دستبند", path: "/shop/men/bracelet" },
          { label: "زنجیر", path: "/shop/men/chain" },
          { label: "ست", path: "/shop/men/sets" },
          { label: "گردنبند", path: "/shop/men/necklace" },
          { label: "گوشواره", path: "/shop/men/earring" },
        ],
      },
      {
        label: "اسپرت",
        path: "/shop/sport",
        children: [
          { label: "انگشتر", path: "/shop/sport/ring" },
          { label: "پلاک", path: "/shop/sport/pendant" },
          { label: "دستبند", path: "/shop/sport/bracelet" },
          { label: "زنجیر", path: "/shop/sport/chain" },
          { label: "ست", path: "/shop/sport/sets" },
          { label: "گردنبند", path: "/shop/sport/necklace" },
          { label: "گوشواره", path: "/shop/sport/earring" },
        ],
      },
    ],
  },
  {
    label: "مقالات",
    path: "/blog",
  },
  {
    label: "درباره ما",
    path: "/about",
  },
  {
    label: "تماس با ما",
    path: "/contact",
  },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`
    fixed top-0 left-0 w-full z-50
    flex items-center justify-between
    h-[80px]
    border-b
    transition-all duration-300
    ${
      scrolled
        ? "bg-[var(--color-white)] border-b-[var(--color-primary)]/20 shadow-lg"
        : "bg-white/50 border-b-[var(--color-secondary)]/20"
    }
  `}
    >
      {/* Right Side */}
      <div className="flex app-container items-center gap-4">
        {/* Logo */}
        <Link to="/">
          <img src={logo} className="w-12" />
        </Link>

        {/* Menu */}
        <div
          className={`
    absolute lg:static
    top-full left-0
    w-full lg:w-auto
    transition-all duration-300
    bg-[var(--color-primary)] lg:bg-transparent
    lg:opacity-100 lg:visible lg:pointer-events-auto

    ${mobileOpen ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}
  `}
        >
          <ul
            className="flex flex-col lg:flex-row gap-2 lg:gap-6 p-4 lg:p-0"
            onClick={() => setMobileOpen(false)}
          >
            {menuData.map((item) => (
              <MenuItem key={item.label} item={item} />
            ))}
          </ul>
        </div>

        <div className="flex gap-1 items-center">
          {/* call */}
          <div className="flex flex-col ">
       
            <div className="flex gap-2 justify-center text-[var(--color-white)] font-bold bg-[var(--color-primary)] py-2 px-3 rounded-3xl">
                <FaPhone color="var(--color-green)" size={18} />
              <div>12345678 - 21+</div>
              
            </div>
          </div>
     
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-2xl"
        >
          <GiHamburgerMenu color="var(--color-white)" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
