import { Link, Outlet } from "react-router-dom";
import "./ui/Layout.css";
import AppContext from "../../features/context/model/lib/AppContext";
import { useContext, useEffect, useState } from "react";
import type IToast from "../../features/toast/model/IToast";
import themeLight from "../../app/ui/ThemeLight";
import themeDark from "../../app/ui/ThemeDark";
import typographyOnest from "../../app/ui/TypographyOnest";
import typographyNunito from "../../app/ui/TypographyNunito";

export default function Layout(
  { toastQueue, setToastQueue }:
  { toastQueue: IToast[], setToastQueue: React.Dispatch<React.SetStateAction<IToast[]>> }
) {
  const { isBusy, user, activeCart, theme, setTheme } = useContext(AppContext);
  const [shownToast, setShownToast] = useState<IToast | undefined>();

  useEffect(() => {
    if (toastQueue.length > 0) {
      if (!shownToast) {
        let toast = toastQueue[0];
        setShownToast(toast);
        setTimeout(
          () => {
            setToastQueue((prev) => prev.filter(t => t.id != toast.id));
            setShownToast(undefined);
          },
          (toast.interval ?? 2) * 1000
        );
      }
    }
  }, [toastQueue]);

  const onToastClick = () => {
    if (!shownToast) return;
    if (shownToast.onClick) {
      shownToast.onClick();
    }
    setToastQueue((prev) => prev.filter(t => t.id != shownToast.id));
    setShownToast(undefined);
  };

  const themeSelectorClick = () => {
    if (!theme) return;
    const nextTheme =
      theme.colorScheme.surface == themeLight.colorScheme.surface
        ? themeDark
        : themeLight;

    setTheme({
      ...nextTheme,
      typography: theme.typography,
    });
  };

  const fontSelectorClick = () => {
    if (!theme) return;
    const nextTypography =
      theme.typography.bodyMedium.fontFamily == typographyOnest.bodyMedium.fontFamily
        ? typographyNunito
        : typographyOnest;

    setTheme({
      ...theme,
      typography: nextTypography,
    });
  };

  return (
    <>
      <header className="amazon-header">
        <div className="header-top">
          <span>
            <Link to="/" className="logo">
              <span className="logo-text">Amazon</span>
              <span className="logo-smile"></span>
            </Link>
            <span
              onClick={themeSelectorClick}
              style={{ backgroundColor: theme?.colorScheme.surface }}
              className="theme-selector"
              title="Змінити тему"
            ></span>
            <span
              onClick={fontSelectorClick}
              style={{
                backgroundColor: theme?.colorScheme.surfaceContainerHigh,
                color: theme?.colorScheme.onSurface,
                fontFamily: theme?.typography.bodyMedium.fontFamily,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                fontWeight: 700,
              }}
              className="theme-selector"
              title="Змінити шрифт"
            >
              Aa
            </span>
          </span>

          <div className="search">
            <select className="search-select" aria-label="Category">
              <option value="all">All</option>
              <option value="tech">Tech</option>
              <option value="books">Books</option>
            </select>
            <input type="text" placeholder="Search Commerce-241..." />
            <button type="button" aria-label="Search">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
              </svg>
            </button>
          </div>

          <nav className="header-nav">
            <Link className="nav-link" to="/" title="Домашня сторінка">
              <span className="nav-bold">
                <span className="material-symbols-outlined">home</span>
                Home
              </span>
            </Link>

            <Link className="nav-link" to="/about" title="Про нас">
              <span className="nav-bold">
                <span className="material-symbols-outlined">info</span>
                About
              </span>
            </Link>

            <Link className="nav-link" to="/contact" title="Контакти">
              <span className="nav-bold">
                <span className="material-symbols-outlined">support_agent</span>
                Contact
              </span>
            </Link>

            {user ? (
              <Link className="nav-link" to="/profile" title="Мій кабінет">
                <span className="nav-bold">
                  <img src={user.imageUrl} alt="User" className="nav-user-avatar" />
                  {user.name}
                </span>
              </Link>
            ) : (
              <Link className="nav-link" to="/auth" title="Вхід до сайту">
                <span className="nav-bold">
                  <span className="material-symbols-outlined">account_circle</span>
                  Sign In
                </span>
              </Link>
            )}

            <Link
              className="nav-link nav-cart"
              to="/cart"
              title={
                !activeCart || activeCart.items.length == 0
                  ? "Ваш кошик порожній"
                  : `У кошику ${activeCart.items.length} позицій на ${activeCart.price} грн`
              }
            >
              <span className="nav-cart-icon">
                <span className="material-symbols-outlined">shopping_cart</span>
                <span className="nav-cart-count">{activeCart?.items.length ?? 0}</span>
              </span>
              <span className="nav-bold">Cart</span>
            </Link>
          </nav>
        </div>

        <div
          className="header-subnav"
          style={{
            backgroundColor: theme?.colorScheme.surfaceDim,
            borderBottomColor: theme?.colorScheme.surfaceContainerHigh,
          }}
        >
          <Link to="/" className="subnav-link subnav-all" style={{ color: theme?.colorScheme.onSurface }}>All</Link>
          <Link to="/" className="subnav-link" style={{ color: theme?.colorScheme.onSurface }}>Home</Link>
          <Link to="/about" className="subnav-link" style={{ color: theme?.colorScheme.onSurface }}>About</Link>
          <Link to="/contact" className="subnav-link" style={{ color: theme?.colorScheme.onSurface }}>Contact</Link>
          <Link to="/auth" className="subnav-link" style={{ color: theme?.colorScheme.onSurface }}>Auth</Link>
        </div>
      </header>

      <main
        style={{
          ...theme?.typography.bodyMedium,
          backgroundColor: theme?.colorScheme.surface,
          color: theme?.colorScheme.onSurface,
        }}
      >
        <Outlet />
      </main>

      <footer>
        <div
          className="footer-top"
          style={{
            backgroundColor: theme?.colorScheme.surfaceDim,
            color: theme?.colorScheme.onSurface,
            borderTopColor: theme?.colorScheme.surfaceContainerHigh,
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top
        </div>

        <div className="footer-bottom">
          <div className="footer-links">
            <Link to="/contact">Customer Service</Link>
            <Link to="/about">About Commerce-241</Link>
            <Link to="/">Conditions of Use</Link>
            <Link to="/">Privacy Notice</Link>
            <Link to="/">Consumer Health Data Privacy Disclosure</Link>
            <Link to="/" className="privacy-choice">
              Your Ads Privacy Choices
              <span className="privacy-badge">✓×</span>
            </Link>
          </div>

          <div className="footer-copy">
            Розробка комерційних додатків,
            &copy; ITSTEP, KNP-241, 2026
            --{toastQueue.length}--
          </div>
        </div>
      </footer>

      {isBusy && (
        <div className="busy-wrapper">
          <div className="busy-content">Loading...</div>
        </div>
      )}

      {shownToast && (
        <div className="toaster-container">
          <div
            onClick={onToastClick}
            className={"toast-view toast-view-" + (shownToast.isUrgent ? "urgent" : "normal")}
          >
            {shownToast.message}
          </div>
        </div>
      )}
    </>
  );
}
