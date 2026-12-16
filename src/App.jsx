import { useEffect, useMemo, useState } from "react";
import { Routes, Route, Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, ArrowUpRight, ShoppingBasket } from "lucide-react";
import Header from "./components/Header";
import Home from "./pages/Home";
import api from "./api/client";
import { useLanguage } from "./context/LanguageContext";
import "./App.css";

const getList = d => Array.isArray(d) ? d : d?.results || [];
const formatPrice = n => new Intl.NumberFormat("ru-RU").format(Number(n||0));

function Catalog() {
  const {t}=useLanguage();
  const [params,setParams]=useSearchParams();
  const [products,setProducts]=useState([]);
  const [categories,setCategories]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(false);
  const search=params.get("search")||"";
  const category=params.get("category")||"";
  const sort=params.get("sort")||"";
  useEffect(()=>{
    let active=true;
    Promise.all([api.get("/products/"),api.get("/categories/")]).then(([p,c])=>{
      if(!active)return;
      setProducts(getList(p.data).filter(x=>x.is_active!==false));
      setCategories(getList(c.data));
    }).catch(()=>{if(active)setError(true)}).finally(()=>{if(active)setLoading(false)});
    return()=>{active=false};
  },[]);
  const visible=useMemo(()=>{
    let data=[...products];
    if(search)data=data.filter(p=>`${p.name} ${p.brand_name||""} ${p.category_name||""}`.toLowerCase().includes(search.toLowerCase()));
    if(category){const match=categories.find(c=>String(c.id)===category||String(c.slug)===category||String(c.name).toLowerCase()===category.toLowerCase());if(match)data=data.filter(p=>String(p.category)===String(match.id)||String(p.category_id)===String(match.id));}
    if(sort==="low")data.sort((a,b)=>Number(a.price)-Number(b.price));
    if(sort==="high")data.sort((a,b)=>Number(b.price)-Number(a.price));
    if(sort==="new")data.sort((a,b)=>Number(b.id)-Number(a.id));
    return data;
  },[products,search,category,sort,categories]);
  const setParam=(key,value)=>{const next=new URLSearchParams(params);if(value)next.set(key,value);else next.delete(key);setParams(next)};
  return <main className="sh-catalog-page"><div className="sh-catalog-banner"><span className="sh-kicker">SPORTHUB / MARKETPLACE</span><h1>{t("catalog")}</h1><p>{t("marketplaceText")}</p><div className="sh-catalog-breadcrumb"><Link to="/">{t("home")}</Link><span>/</span>{t("catalog")}</div></div>
    <div className="sh-catalog-layout"><aside className="sh-filter-panel"><div className="sh-filter-title"><SlidersHorizontal size={18}/><b>{t("filters")}</b></div><label>{t("categories")}</label><button className={!category?"active":""} onClick={()=>setParam("category","")}>{t("all")}</button>{categories.map(c=><button key={c.id} className={category===String(c.id)?"active":""} onClick={()=>setParam("category",String(c.id))}>{c.name}</button>)}</aside>
    <section className="sh-catalog-results"><div className="sh-catalog-toolbar"><div><b>{visible.length}</b> {t("result")}</div><label>{t("sort")}<select value={sort} onChange={e=>setParam("sort",e.target.value)}><option value="">{t("newest")}</option><option value="low">{t("priceLow")}</option><option value="high">{t("priceHigh")}</option><option value="new">{t("newest")}</option></select></label></div>
      {loading?<p className="sh-loading">{t("loading")}</p>:error?<p className="sh-loading">{t("error")}</p>:visible.length?<div className="sh-product-grid">{visible.map(p=><Link className="sh-product" key={p.id} to={`/catalog?search=${encodeURIComponent(p.name||"")}`}><div className="sh-product-visual">{p.image_url?<img src={p.image_url} alt={p.name}/>:<div className="sh-product-placeholder"><ShoppingBasket size={42}/><span>SPORTHUB</span></div>}<span className={`sh-stock ${p.stock>0?"available":""}`}>{p.stock>0?t("inStock"):t("outOfStock")}</span><span className="sh-product-arrow"><ArrowUpRight size={19}/></span></div><div className="sh-product-meta"><span>{p.brand_name||"SPORT EQUIPMENT"}</span><h3>{p.name}</h3><div><strong>{formatPrice(p.price)} {t("som")}</strong><small>{t("details")} <ArrowUpRight size={14}/></small></div></div></Link>)}</div>:<div className="sh-empty"><Search/><span>{t("emptySearch")}</span></div>}
    </section></div></main>;
}
function AuthPlaceholder({register=false}){const {t}=useLanguage();return <main className="sh-auth-placeholder"><span className="sh-kicker">SPORTHUB / ACCOUNT</span><h1>{register?t("seller"):t("account")}</h1><p>Раздел находится в разработке.</p><Link to="/catalog" className="sh-btn sh-btn-primary">{t("explore")} <ArrowUpRight size={18}/></Link></main>}
export default function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/catalog" element={<Catalog/>}/><Route path="/login" element={<AuthPlaceholder/>}/><Route path="/register" element={<AuthPlaceholder register/>}/><Route path="*" element={<Home/>}/></Routes></>}
