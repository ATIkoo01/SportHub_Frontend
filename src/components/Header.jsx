import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, Heart, ShoppingBag, UserRound, Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "./Header.css";

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    navigate(`/catalog${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`);
    setOpen(false);
  };
  const close = () => setOpen(false);
  return <header className="sh-header">
    <div className="sh-topline"><span>{t("marketplace")}</span><i />{t("announcement")}<span className="sh-topline-right">BUILT FOR EVERY SPORT <ArrowUpRight size={13}/></span></div>
    <div className="sh-header-main">
      <Link to="/" className="sh-logo" onClick={close}><span className="sh-logo-mark">S</span><span>SPORT<span>HUB</span><b>.</b></span></Link>
      <form className="sh-search" onSubmit={submit}><Search size={19}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t("search")}/><button aria-label={t("catalog")}><Search size={18}/></button></form>
      <div className="sh-header-tools">
        <label className="sh-language"><span className="sr-only">{t("language")}</span><select value={language} onChange={e=>setLanguage(e.target.value)}><option value="ru">RU</option><option value="kg">KG</option><option value="en">EN</option></select></label>
        <Link to="/catalog" className="sh-tool" title={t("favorites")}><Heart/><span>{t("favorites")}</span></Link>
        <Link to="/catalog" className="sh-tool" title={t("cart")}><ShoppingBag/><span>{t("cart")}</span></Link>
        <Link to="/login" className="sh-tool sh-account" title={t("account")}><UserRound/><span>{t("account")}</span></Link>
        <button className="sh-mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      </div>
    </div>
    <nav className={`sh-nav ${open?"is-open":""}`}>
      <div className="sh-nav-inner">
        <NavLink to="/" end onClick={close}>{t("home")}</NavLink>
        <NavLink to="/catalog" onClick={close}>{t("catalog")}</NavLink>
        <a href="/#categories" onClick={close}>{t("categories")}</a>
        <a href="/#popular" onClick={close}>{t("popular")}</a>
        <span className="sh-nav-spacer"/>
        <Link to="/register" className="sh-seller-link" onClick={close}>{t("seller")} <ArrowUpRight size={15}/></Link>
      </div>
    </nav>
  </header>;
}
