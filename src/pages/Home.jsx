import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ShieldCheck, ShoppingBasket, Headphones, Sparkles } from "lucide-react";
import api from "../api/client";
import { useLanguage } from "../context/LanguageContext";
import ProductCard from "../components/ProductCard";
import { sportCategories } from "../data/categories";
import { SITE } from "../config/site";

const brands = ["NIKE", "adidas", "PUMA", "REEBOK", "UNDER ARMOUR"];
const benefits = [
  { icon: ShieldCheck, title: "benefit1", text: "benefit1Text" },
  { icon: ShoppingBasket, title: "benefit2", text: "benefit2Text" },
  { icon: Headphones, title: "benefit3", text: "benefit3Text" },
];
const list = (d) => (Array.isArray(d) ? d : d?.results || []);

export default function Home() {
  const { t, language } = useLanguage();
  const [products, setProducts] = useState([]);
  const [apiError, setApiError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    api.get("/products/")
      .then((res) => { if (alive) setProducts(list(res.data).filter((p) => p.is_active !== false)); })
      .catch(() => { if (alive) setApiError(true); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const featured = useMemo(() => products.slice(0, 8), [products]);
  // Реальные цифры вместо «01» и «∞»
  const stats = useMemo(() => ({
    stores: new Set(products.map((p) => p.shop_name || p.shop)).size,
    products: products.length,
  }), [products]);
  const num = (n) => (loading || apiError ? "—" : n);

  const contacts = [
    SITE.phone && { label: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
    SITE.email && { label: SITE.email, href: `mailto:${SITE.email}` },
    SITE.instagram && { label: "Instagram", href: SITE.instagram },
    SITE.telegram && { label: "Telegram", href: SITE.telegram },
    SITE.whatsapp && { label: "WhatsApp", href: SITE.whatsapp },
  ].filter(Boolean);

  return (
    <main className="sh-home">
      <section className="sh-hero">
        <div className="sh-hero-copy">
          <div className="sh-eyebrow"><span /> {t("heroEyebrow")} <b> / KYRGYZSTAN</b></div>
          <h1>{t("heroTitle")}<br /><em>{t("heroAccent")}</em></h1>
          <p>{t("heroText")}</p>
          <div className="sh-hero-actions">
            <Link to="/catalog" className="sh-btn sh-btn-primary">{t("explore")} <ArrowUpRight size={19} /></Link>
            <a href="#categories" className="sh-btn sh-btn-ghost">{t("discover")} <ArrowRight size={18} /></a>
          </div>
          <div className="sh-hero-stats">
            <div><strong>{sportCategories.length}</strong><small>{t("categories")}</small></div><i />
            <div><strong>{num(stats.stores)}</strong><small>{t("statStores")}</small></div><i />
            <div><strong>{num(stats.products)}</strong><small>{t("statProducts")}</small></div>
          </div>
        </div>
        <div className="sh-hero-art">
          <img src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1400&q=90" alt="" />
          <div className="sh-hero-art-shade" />
          <div className="sh-hero-stamp"><span>MOVE</span><span>YOUR</span><b>WAY.</b></div>
          <Link to="/catalog" className="sh-hero-float">
            <span><Sparkles size={20} /></span>
            <div><b>{t("heroFloatTitle")}</b><small>{t("heroFloatText")}</small></div>
            <ArrowUpRight size={19} />
          </Link>
          <div className="sh-hero-caption">SPORTHUB® <span>01 / ACTIVE LIFE</span></div>
        </div>
      </section>

      <section className="sh-benefits">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div className="sh-benefit" key={title}>
            <span><Icon size={22} /></span>
            <div><b>{t(title)}</b><small>{t(text)}</small></div>
          </div>
        ))}
      </section>

      <section className="sh-section" id="categories">
        <div className="sh-section-head">
          <div><span className="sh-kicker">{t("kExplore")}</span><h2>{t("categoriesTitle")}</h2><p>{t("categoriesText")}</p></div>
          <Link to="/catalog" className="sh-text-link">{t("allProducts")} <ArrowUpRight size={17} /></Link>
        </div>
        <div className="sh-category-grid">
          {sportCategories.map((c, i) => {
            const Icon = c.icon;
            return (
              <Link to={`/catalog?category=${encodeURIComponent(c.key)}`} className={`sh-category tone-${c.tone} cat-${i + 1}`} key={c.key}>
                <img src={c.image} alt="" loading="lazy" />
                <span className="sh-cat-index">0{i + 1}</span>
                <div className="sh-cat-copy"><Icon size={22} /><h3>{c.name[language]}</h3><p>{c.desc[language]}</p></div>
                <span className="sh-cat-arrow"><ArrowUpRight size={20} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="sh-brands">
        <div><span className="sh-kicker">{t("kBrands")}</span><h3>{t("brandsTitle")}</h3></div>
        <div className="sh-brand-list">
          {brands.map((b) => (
            <Link key={b} to={`/catalog?search=${encodeURIComponent(b)}`}>{b}</Link>
          ))}
        </div>
      </section>

      <section className="sh-section sh-products-section" id="popular">
        <div className="sh-section-head">
          <div><span className="sh-kicker">{t("kPicks")}</span><h2>{t("popularTitle")}</h2><p>{t("popularText")}</p></div>
          <Link to="/catalog" className="sh-text-link">{t("allProducts")} <ArrowUpRight size={17} /></Link>
        </div>
        {loading ? (
          <div className="sh-product-grid">
            {Array.from({ length: 4 }, (_, i) => <div className="sh-skeleton" key={i}><i /><b /><span /></div>)}
          </div>
        ) : apiError ? (
          <div className="sh-empty"><b>!</b><span>{t("error")}</span></div>
        ) : featured.length ? (
          <div className="sh-product-grid">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        ) : (
          <div className="sh-empty"><ShoppingBasket /><span>{t("noProducts")}</span></div>
        )}
      </section>

      <section className="sh-market-promo">
        <div className="sh-market-promo-copy">
          <span className="sh-kicker">{t("kPlatform")}</span>
          <h2>{t("marketplaceTitle")}</h2>
          <p>{t("marketplaceText")}</p>
          <Link to="/catalog" className="sh-btn sh-btn-light">{t("shopNow")} <ArrowUpRight size={18} /></Link>
        </div>
        <div className="sh-market-promo-image">
          <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=90" alt="" loading="lazy" />
          <span>{t("trainDifferent")}</span>
        </div>
      </section>

      <section className="sh-discovery">
        <div><span className="sh-kicker">{t("kMoving")}</span><h2>{t("territory1")}<br /><em>{t("territory2")}</em></h2></div>
        <div className="sh-discovery-image">
          <img src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1000&q=85" alt="" loading="lazy" />
          <Link to="/catalog">{t("exploreMore")} <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <footer className="sh-footer">
        <div className="sh-footer-main">
          <div className="sh-footer-brand">
            <Link to="/" className="sh-logo"><span className="sh-logo-mark">S</span><span>SPORT<span>HUB</span><b>.</b></span></Link>
            <p>{t("footerText")}</p>
          </div>
          <div><b>{t("customer")}</b><Link to="/catalog">{t("catalog")}</Link><a href="/#categories">{t("categories")}</a><a href="/#popular">{t("popular")}</a></div>
          <div><b>SPORTHUB</b><Link to="/">{t("home")}</Link><Link to="/register">{t("seller")}</Link><Link to="/login">{t("account")}</Link></div>
          <div>
            <b>{t("support")}</b>
            {contacts.length
              ? contacts.map((c) => <a key={c.label} href={c.href} target="_blank" rel="noreferrer">{c.label}</a>)
              : <span>{t("contactsSoon")}</span>}
            <span>KYRGYZSTAN</span>
          </div>
        </div>
        <div className="sh-footer-bottom"><span>© 2026 SPORTHUB. {t("allRights")}</span><span>MOVE YOUR WAY.</span></div>
      </footer>
    </main>
  );
}
