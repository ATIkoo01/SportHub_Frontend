import { useEffect, useMemo, useState } from "react";
import { Routes, Route, Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, ArrowUpRight } from "lucide-react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Home from "./pages/Home";
import api from "./api/client";
import { findCategory } from "./data/categories";
import { useLanguage } from "./context/LanguageContext";
import "./App.css";
import "./styles/polish.css";

const getList = (d) => (Array.isArray(d) ? d : d?.results || []);

function Catalog() {
  const { t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const search = params.get("search") || "";
  const category = params.get("category") || "";
  const sort = params.get("sort") || "new";

  useEffect(() => {
    let active = true;
    Promise.all([api.get("/products/"), api.get("/categories/")])
      .then(([p, c]) => {
        if (!active) return;
        setProducts(getList(p.data).filter((x) => x.is_active !== false));
        setCategories(getList(c.data));
      })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  // «football» / «Футбол» / id → категория из API
  const activeCategory = useMemo(() => findCategory(category, categories), [category, categories]);

  const visible = useMemo(() => {
    let data = [...products];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter((p) => `${p.name} ${p.brand_name || ""} ${p.category_name || ""} ${p.shop_name || ""}`.toLowerCase().includes(q));
    }
    if (category) {
      // Раньше при неизвестной категории фильтр молча не применялся и показывались все товары
      data = activeCategory ? data.filter((p) => String(p.category) === String(activeCategory.id)) : [];
    }
    if (sort === "low") data.sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === "high") data.sort((a, b) => Number(b.price) - Number(a.price));
    if (sort === "new") data.sort((a, b) => Number(b.id) - Number(a.id));
    return data;
  }, [products, search, category, activeCategory, sort]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  return (
    <main className="sh-catalog-page">
      <div className="sh-catalog-banner">
        <span className="sh-kicker">SPORTHUB / MARKETPLACE</span>
        <h1>{t("catalog")}</h1>
        <p>{t("marketplaceText")}</p>
        <div className="sh-catalog-breadcrumb"><Link to="/">{t("home")}</Link><span>/</span>{t("catalog")}</div>
      </div>

      <div className="sh-catalog-layout">
        <aside className="sh-filter-panel">
          <div className="sh-filter-title"><SlidersHorizontal size={18} /><b>{t("filters")}</b></div>
          <label>{t("categories")}</label>
          <button className={!category ? "active" : ""} onClick={() => setParam("category", "")}>{t("all")}</button>
          {categories.map((c) => (
            <button key={c.id} className={activeCategory?.id === c.id ? "active" : ""} onClick={() => setParam("category", String(c.id))}>
              {c.name}
            </button>
          ))}
          {(search || category) && (
            <button className="sh-clear" onClick={() => setParams(new URLSearchParams())}>{t("clear")}</button>
          )}
        </aside>

        <section className="sh-catalog-results">
          <div className="sh-catalog-toolbar">
            <div>{t("result")}: <b>{visible.length}</b></div>
            <label>{t("sort")}
              <select value={sort} onChange={(e) => setParam("sort", e.target.value)}>
                <option value="new">{t("newest")}</option>
                <option value="low">{t("priceLow")}</option>
                <option value="high">{t("priceHigh")}</option>
              </select>
            </label>
          </div>
          {loading ? <p className="sh-loading">{t("loading")}</p>
            : error ? <p className="sh-loading">{t("error")}</p>
            : visible.length ? <div className="sh-product-grid">{visible.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            : <div className="sh-empty"><Search /><span>{t("emptySearch")}</span></div>}
        </section>
      </div>
    </main>
  );
}

function AuthPlaceholder({ register = false }) {
  const { t } = useLanguage();
  return (
    <main className="sh-auth-placeholder">
      <span className="sh-kicker">SPORTHUB / ACCOUNT</span>
      <h1>{register ? t("seller") : t("account")}</h1>
      <p>Раздел находится в разработке.</p>
      <Link to="/catalog" className="sh-btn sh-btn-primary">{t("explore")} <ArrowUpRight size={18} /></Link>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/login" element={<AuthPlaceholder />} />
        <Route path="/register" element={<AuthPlaceholder register />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
