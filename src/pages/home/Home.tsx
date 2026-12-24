import { useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type ICategory from "../../entities/category/model/ICategory";
import CategoryApi from "../../entities/category/model/api/CategoryApi";
import "./ui/Home.css";
import AppContext from "../../features/context/model/lib/AppContext";

interface IHeroBanner {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  link: string;
  background: string;
  textColor: string;
  imageUrl?: string;
}

const heroBanners: IHeroBanner[] = [
  {
    id: "tech",
    title: "Tech must-haves",
    subtitle: "Shop electronics & workspace",
    badge: "New arrivals",
    link: "/section/laptops",
    background: "linear-gradient(160deg, #4B6B52 0%, #2C3F31 100%)",
    textColor: "#F7F6F3",
    imageUrl: "/mock/1banner.avif",
  },
  {
    id: "kitchen",
    title: "Kitchen needs",
    subtitle: "Minimalist home & coffee",
    badge: "Bestsellers",
    link: "/section/kitchen",
    background: "linear-gradient(160deg, #5A5550 0%, #322E2B 100%)",
    textColor: "#F7F6F3",
    imageUrl: "/mock/2banner.avif",
  },
  {
    id: "apparel",
    title: "Apparel under $25",
    subtitle: "Everyday capsule essentials",
    badge: "Up to 30% off",
    link: "/",
    background: "linear-gradient(160deg, #48636E 0%, #283A42 100%)",
    textColor: "#F7F6F3",
    imageUrl: "/mock/3banner.avif",
  },
  {
    id: "home",
    title: "Cozy home decor",
    subtitle: "Soft textures & lighting",
    badge: "Curated",
    link: "/",
    background: "linear-gradient(160deg, #9CC2A4 0%, #6D9175 100%)",
    textColor: "#18281C",
    imageUrl: "/mock/4banner.avif",
  },
  {
    id: "deals",
    title: "End of year deals",
    subtitle: "Special prices for members",
    badge: "Limited",
    link: "/",
    background: "linear-gradient(160deg, #D5D0C5 0%, #B8B2A6 100%)",
    textColor: "#231F1D",
    imageUrl: "/mock/5banner.mp4",
  },
  {
    id: "audio",
    title: "Audio & Sound",
    subtitle: "Headphones & minimal speakers",
    badge: "Top rated",
    link: "/section/laptops",
    background: "linear-gradient(160deg, #3B4A42 0%, #212B26 100%)",
    textColor: "#F7F6F3",
    imageUrl: "/mock/6banner.mp4",
  },
  {
    id: "workspace",
    title: "Desk & Study",
    subtitle: "Organizers, lamps & accessories",
    badge: "Productivity",
    link: "/section/laptops",
    background: "linear-gradient(160deg, #5C6B73 0%, #374247 100%)",
    textColor: "#F7F6F3",
    imageUrl: "/mock/7banner.mp4",
  },
  {
    id: "wellness",
    title: "Self-care & Fitness",
    subtitle: "Daily routine & recovery gear",
    badge: "Popular",
    link: "/",
    background: "linear-gradient(160deg, #86A38C 0%, #57735D 100%)",
    textColor: "#F7F6F3",
    imageUrl: "/mock/8banner.avif",
  },
  {
    id: "books",
    title: "Books & Stationery",
    subtitle: "Notebooks, planners & editions",
    badge: "Staff picks",
    link: "/",
    background: "linear-gradient(160deg, #C7C2B8 0%, #A39E93 100%)",
    textColor: "#231F1D",
    imageUrl: "/mock/9banner.avif",
  },
  {
    id: "gifts",
    title: "Gift Ideas",
    subtitle: "Thoughtful sets for any occasion",
    badge: "Collection",
    link: "/",
    background: "linear-gradient(160deg, #433E3B 0%, #262321 100%)",
    textColor: "#F7F6F3",
    imageUrl: "/mock/10banner.avif",
  },
];

export default function Home() {
  const { setBusy, addToast, theme } = useContext(AppContext);
  const navigate = useNavigate();
  const [categories, setCategories] = useState<ICategory[]>([]);
  const bannersRef = useRef<HTMLDivElement>(null);
  const navTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setBusy(true);
    CategoryApi.getAll()
      .then(setCategories)
      .finally(() => setBusy(false));

    return () => {
      if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    };
  }, []);

  const showTestToast = () => {
    addToast({
      message: "Натисніть на повідомлення, щоб перейти в кабінет!",
      interval: 10,
      onClick: () => navigate("/profile"),
    });
  };

  const scrollBanners = (direction: "left" | "right") => {
    if (!bannersRef.current) return;
    const step = bannersRef.current.clientWidth * 0.6;
    bannersRef.current.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const handleBannerClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: string
  ) => {
    e.preventDefault();
    e.currentTarget.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });

    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    navTimeoutRef.current = window.setTimeout(() => {
      navigate(link);
    }, 350);
  };

  return (
    <>
      <section className="hero-banners-wrapper">
        <button
          type="button"
          className="hero-scroll-btn hero-scroll-left"
          onClick={() => scrollBanners("left")}
          aria-label="Scroll left"
        >
          ‹
        </button>

        <div className="hero-banners-track" ref={bannersRef}>
          {heroBanners.map((banner) => {
            const isVideo = banner.imageUrl?.toLowerCase().endsWith(".mp4");

            return (
              <Link
                key={banner.id}
                to={banner.link}
                onClick={(e) => handleBannerClick(e, banner.link)}
                className="hero-banner-card"
                style={{
                  background: banner.background,
                  color: banner.textColor,
                }}
              >
                <div className="hero-banner-top">
                  <span className="hero-banner-badge">{banner.badge}</span>
                  <h3 style={theme?.typography.headlineSmall}>{banner.title}</h3>
                  <p style={theme?.typography.bodyMedium}>{banner.subtitle}</p>
                </div>

                {banner.imageUrl ? (
                  <div className="hero-banner-image-wrap">
                    {isVideo ? (
                      <video
                        src={banner.imageUrl}
                        className="hero-banner-image"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : (
                      <img
                        src={banner.imageUrl}
                        alt={banner.title}
                        className="hero-banner-image"
                      />
                    )}
                  </div>
                ) : (
                  <div className="hero-banner-placeholder">
                    <span>Explore →</span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          className="hero-scroll-btn hero-scroll-right"
          onClick={() => scrollBanners("right")}
          aria-label="Scroll right"
        >
          ›
        </button>
      </section>

      <h1
        onClick={showTestToast}
        style={{ ...theme?.typography.headlineLarge, cursor: "pointer" }}
      >
        <span className="material-symbols-outlined">home</span>
        Вітаємо у крамниці!
      </h1>

      <div className="category-container">
        {categories.map((ctg) => (
          <div key={ctg.id} className="category-block">
            <div className="category-header">
              <h2 style={theme?.typography.headlineSmall}>{ctg.title}</h2>
              <Link to="">&gt;</Link>
            </div>
            <div className="category-items">
              {ctg.items.map((item) => (
                <div key={item.id} className="category-item">
                  <Link to={`/section/${item.href}`}>
                    <img src={item.imageUrl} />
                    <span style={theme?.typography.bodyMedium}>{item.subtitle}</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
