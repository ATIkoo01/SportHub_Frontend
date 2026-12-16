import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ShieldCheck, ShoppingBasket, Truck, Headphones, Dumbbell, Footprints, Bike, Volleyball, ChevronRight, Sparkles } from "lucide-react";
import api from "../api/client";
import { useLanguage } from "../context/LanguageContext";

const categories = [
  {key:"football",name:{ru:"Футбол",kg:"Футбол",en:"Football"},desc:{ru:"Мячи, бутсы и экипировка",kg:"Топ, бутсы жана жабдуу",en:"Balls, boots and equipment"},image:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=85",tone:"lime",icon:Footprints},
  {key:"fitness",name:{ru:"Фитнес",kg:"Фитнес",en:"Fitness"},desc:{ru:"Для зала и домашних тренировок",kg:"Зал жана үй машыгуулары үчүн",en:"For gym and home workouts"},image:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=85",tone:"orange",icon:Dumbbell},
  {key:"basketball",name:{ru:"Баскетбол",kg:"Баскетбол",en:"Basketball"},desc:{ru:"Для игры на любой площадке",kg:"Ар бир аянтча үчүн",en:"For every court"},image:"https://images.unsplash.com/photo-1546519638-68e109498ffc?w=900&q=85",tone:"blue",icon:ShoppingBasket},
  {key:"running",name:{ru:"Бег",kg:"Чуркоо",en:"Running"},desc:{ru:"Обувь и аксессуары",kg:"Бут кийим жана аксессуарлар",en:"Shoes and accessories"},image:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=900&q=85",tone:"purple",icon:Footprints},
  {key:"volleyball",name:{ru:"Волейбол",kg:"Волейбол",en:"Volleyball"},desc:{ru:"Экипировка для команды",kg:"Команда үчүн жабдуу",en:"Team equipment"},image:"https://images.unsplash.com/photo-1592656094267-764a45160876?w=900&q=85",tone:"red",icon:Volleyball}
];
const brands = ["NIKE","adidas","PUMA","REEBOK","UNDER ARMOUR"];
const benefits = [{icon:ShieldCheck,title:"benefit1",text:"benefit1Text"},{icon:ShoppingBasket,title:"benefit2",text:"benefit2Text"},{icon:Headphones,title:"benefit3",text:"benefit3Text"}];
const list = d => Array.isArray(d) ? d : d?.results || [];
const money = v => new Intl.NumberFormat("ru-RU").format(Number(v||0));

function ProductTile({product,t}) {
  return <Link className="sh-product" to={`/catalog?search=${encodeURIComponent(product.name||"")}`}>
    <div className="sh-product-visual">
      {product.image_url ? <img src={product.image_url} alt={product.name} loading="lazy"/> : <div className="sh-product-placeholder"><ShoppingBasket size={42}/><span>SPORTHUB</span></div>}
      <span className={`sh-stock ${product.stock>0?"available":""}`}>{product.stock>0?t("inStock"):t("outOfStock")}</span>
      <span className="sh-product-arrow"><ArrowUpRight size={19}/></span>
    </div>
    <div className="sh-product-meta"><span>{product.brand_name||"SPORT EQUIPMENT"}</span><h3>{product.name}</h3><div><strong>{money(product.price)} {t("som")}</strong><small>{t("details")} <ChevronRight size={14}/></small></div></div>
  </Link>;
}

export default function Home() {
  const {t,language}=useLanguage();
  const [products,setProducts]=useState([]);
  const [apiError,setApiError]=useState(false);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    let alive=true;
    Promise.all([api.get("/products/")]).then(([res])=>{
      if(alive)setProducts(list(res.data).filter(p=>p.is_active!==false));
    }).catch(()=>{if(alive)setApiError(true)}).finally(()=>{if(alive)setLoading(false)});
    return()=>{alive=false};
  },[]);
  const featured=useMemo(()=>products.slice(0,8),[products]);
  const categoryLink=(key)=>`/catalog?category=${encodeURIComponent(key)}`;
  return <main className="sh-home">
    <section className="sh-hero">
      <div className="sh-hero-copy">
        <div className="sh-eyebrow"><span/> {t("heroEyebrow")} <b> / KYRGYZSTAN</b></div>
        <h1>{t("heroTitle")}<br/><em>{t("heroAccent")}</em></h1>
        <p>{t("heroText")}</p>
        <div className="sh-hero-actions"><Link to="/catalog" className="sh-btn sh-btn-primary">{t("explore")} <ArrowUpRight size={19}/></Link><a href="#categories" className="sh-btn sh-btn-ghost">{t("discover")} <ArrowRight size={18}/></a></div>
        <div className="sh-hero-stats"><div><strong>05<span>+</span></strong><small>{t("categories")}</small></div><i/><div><strong>01</strong><small>{t("cart")}</small></div><i/><div><strong>∞</strong><small>SPORTS & MORE</small></div></div>
      </div>
      <div className="sh-hero-art">
        <img src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1400&q=90" alt="Athlete running on track"/>
        <div className="sh-hero-art-shade"/>
        <div className="sh-hero-stamp"><span>MOVE</span><span>YOUR</span><b>WAY.</b></div>
        <div className="sh-hero-float"><span><Sparkles size={20}/></span><div><b>FIND YOUR EDGE</b><small>Gear up. Get out. Go further.</small></div><ArrowUpRight size={19}/></div>
        <div className="sh-hero-caption">SPORTHUB® <span>01 / ACTIVE LIFE</span></div>
      </div>
    </section>
    <section className="sh-benefits">{benefits.map(({icon:Icon,title,text})=><div className="sh-benefit" key={title}><span><Icon size={22}/></span><div><b>{t(title)}</b><small>{t(text)}</small></div></div>)}</section>
    <section className="sh-section" id="categories">
      <div className="sh-section-head"><div><span className="sh-kicker">01 / EXPLORE</span><h2>{t("categoriesTitle")}</h2><p>{t("categoriesText")}</p></div><Link to="/catalog" className="sh-text-link">{t("allProducts")} <ArrowUpRight size={17}/></Link></div>
      <div className="sh-category-grid">{categories.map((c,i)=>{const Icon=c.icon;return <Link to={categoryLink(c.key)} className={`sh-category tone-${c.tone} cat-${i+1}`} key={c.key}><img src={c.image} alt={c.name[language]} loading="lazy"/><span className="sh-cat-index">0{i+1}</span><div className="sh-cat-copy"><Icon size={22}/><h3>{c.name[language]}</h3><p>{c.desc[language]}</p></div><span className="sh-cat-arrow"><ArrowUpRight size={20}/></span></Link>})}</div>
    </section>
    <section className="sh-brands"><div><span className="sh-kicker">SELECTED LABELS</span><h3>{t("brandsTitle")}</h3></div><div className="sh-brand-list">{brands.map(b=><span key={b}>{b}</span>)}</div></section>
    <section className="sh-section sh-products-section" id="popular">
      <div className="sh-section-head"><div><span className="sh-kicker">02 / THE COMMUNITY PICKS</span><h2>{t("popularTitle")}</h2><p>{t("popularText")}</p></div><Link to="/catalog" className="sh-text-link">{t("allProducts")} <ArrowUpRight size={17}/></Link></div>
      {loading?<div className="sh-product-grid">{Array.from({length:4},(_,i)=><div className="sh-skeleton" key={i}><i/><b/><span/></div>)}</div>:apiError?<div className="sh-empty"><b>!</b><span>{t("error")}</span></div>:featured.length?<div className="sh-product-grid">{featured.map(p=><ProductTile key={p.id} product={p} t={t}/>)}</div>:<div className="sh-empty"><ShoppingBasket/><span>{t("noProducts")}</span></div>}
    </section>
    <section className="sh-market-promo"><div className="sh-market-promo-copy"><span className="sh-kicker">ONE PLATFORM. MANY STORES.</span><h2>{t("marketplaceTitle")}</h2><p>{t("marketplaceText")}</p><Link to="/catalog" className="sh-btn sh-btn-light">{t("shopNow")} <ArrowUpRight size={18}/></Link></div><div className="sh-market-promo-image"><img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=90" alt="Training equipment" loading="lazy"/><span>TRAIN DIFFERENT.</span></div></section>
    <section className="sh-discovery"><div><span className="sh-kicker">03 / KEEP MOVING</span><h2>SPORT IS<br/><em>YOUR TERRITORY.</em></h2></div><div className="sh-discovery-image"><img src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1000&q=85" alt="Cycling outdoors" loading="lazy"/><Link to="/catalog">EXPLORE MORE <ArrowUpRight size={17}/></Link></div></section>
    <footer className="sh-footer"><div className="sh-footer-main"><div className="sh-footer-brand"><Link to="/" className="sh-logo"><span className="sh-logo-mark">S</span><span>SPORT<span>HUB</span><b>.</b></span></Link><p>{t("footerText")}</p></div><div><b>{t("customer")}</b><Link to="/catalog">{t("catalog")}</Link><Link to="/catalog">{t("categories")}</Link><Link to="/catalog">{t("popular")}</Link></div><div><b>SPORTHUB</b><Link to="/">{t("home")}</Link><Link to="/register">{t("seller")}</Link><Link to="/login">{t("account")}</Link></div><div><b>{t("support")}</b><span>KYRGYZSTAN</span><span>BUILT FOR EVERY SPORT</span></div></div><div className="sh-footer-bottom"><span>© 2026 SPORTHUB. {t("allRights")}</span><span>MOVE YOUR WAY.</span></div></footer>
  </main>;
}
