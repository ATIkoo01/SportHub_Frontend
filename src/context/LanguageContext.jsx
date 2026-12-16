import { createContext, createElement, useContext, useEffect, useMemo, useState } from "react";

const translations = {
  ru: {
    marketplace:"СПОРТИВНЫЙ МАРКЕТПЛЕЙС", announcement:"Всё для спорта — в одном месте",
    home:"Главная", catalog:"Каталог", categories:"Категории", popular:"Популярное",
    seller:"Стать продавцом", search:"Найти товары, бренды и экипировку",
    account:"Аккаунт", favorites:"Избранное", cart:"Корзина", language:"Язык",
    heroEyebrow:"ЭКИПИРОВКА ДЛЯ ТВОЕГО ТЕМПА", heroTitle:"ТВОЯ ИГРА.", heroAccent:"ТВОИ ПРАВИЛА.",
    heroText:"Открой спортивные товары для тренировок, соревнований и активной жизни. Выбирай среди предложений разных магазинов на одной платформе.",
    explore:"Открыть каталог", discover:"Выбрать направление", categoriesTitle:"Найди свой спорт",
    categoriesText:"Экипировка и инвентарь для каждого движения.",
    popularTitle:"Выбор спортивного сообщества", popularText:"Товары, которые помогут двигаться дальше.",
    allProducts:"Все товары", brandsTitle:"Бренды, которым доверяют",
    marketplaceTitle:"Больше магазинов. Больше выбора.",
    marketplaceText:"Собирай товары разных продавцов в одной корзине и оформляй покупки удобнее.",
    shopNow:"Начать покупки", benefit1:"Проверенные предложения", benefit1Text:"Товары от разных спортивных магазинов",
    benefit2:"Одна корзина", benefit2Text:"Покупки у нескольких продавцов вместе",
    benefit3:"Выбор без границ", benefit3Text:"От экипировки до тренировочного инвентаря",
    inStock:"В наличии", outOfStock:"Нет в наличии", som:"сом", details:"Подробнее",
    noProducts:"Пока нет доступных товаров. Загляни позже.", loading:"Загружаем товары…",
    error:"Не удалось загрузить товары. Проверь, запущен ли сервер.",
    footerText:"Платформа для спорта, движения и новых достижений.",
    customer:"Покупателям", about:"О SportHub", support:"Поддержка",
    allRights:"Все права защищены.", result:"Найдено товаров", emptySearch:"По вашему запросу ничего не найдено.",
    filters:"Фильтры", sort:"Сортировка", newest:"Сначала новые", priceLow:"Сначала дешевле", priceHigh:"Сначала дороже",
    all:"Все", clear:"Сбросить",
    statStores:"Магазинов", statProducts:"Товаров", left:"Осталось", contactsSoon:"Контакты скоро появятся",
    heroFloatTitle:"ТВОЁ ПРЕИМУЩЕСТВО", heroFloatText:"Экипируйся. Выходи. Двигайся дальше.",
    kExplore:"01 / НАПРАВЛЕНИЯ", kBrands:"ОТОБРАННЫЕ БРЕНДЫ", kPicks:"02 / ВЫБОР СООБЩЕСТВА",
    kPlatform:"ОДНА ПЛАТФОРМА. МНОГО МАГАЗИНОВ.", kMoving:"03 / ДВИГАЙСЯ",
    trainDifferent:"ТРЕНИРУЙСЯ ПО-НОВОМУ.", territory1:"СПОРТ — ТВОЯ", territory2:"ТЕРРИТОРИЯ.", exploreMore:"СМОТРЕТЬ ВСЁ"
  },
  kg: {
    marketplace:"СПОРТТУК МАРКЕТПЛЕЙС", announcement:"Спорт үчүн керектүүнүн баары бир жерде",
    home:"Башкы бет", catalog:"Каталог", categories:"Категориялар", popular:"Популярдуу",
    seller:"Сатуучу болуу", search:"Товарларды, бренддерди жана жабдууларды издөө",
    account:"Аккаунт", favorites:"Тандалгандар", cart:"Себет", language:"Тил",
    heroEyebrow:"СЕНИН ЫҢГАЙЫҢА ЖАРАША ЖАБДУУ", heroTitle:"СЕНИН ОЮНУҢ.", heroAccent:"СЕНИН ЭРЕЖЕҢ.",
    heroText:"Машыгуу, мелдеш жана активдүү жашоо үчүн спорттук товарларды тап. Ар кайсы дүкөндөрдүн сунуштарын бир платформадан танда.",
    explore:"Каталогду ачуу", discover:"Спорт багытын тандоо", categoriesTitle:"Өз спортуңду тап",
    categoriesText:"Ар бир кыймыл үчүн жабдуу жана шаймандар.",
    popularTitle:"Спорт сүйүүчүлөрдүн тандоосу", popularText:"Алга жылууга жардам берген товарлар.",
    allProducts:"Бардык товарлар", brandsTitle:"Ишенимдүү бренддер",
    marketplaceTitle:"Көбүрөөк дүкөн. Көбүрөөк тандоо.",
    marketplaceText:"Ар башка сатуучулардын товарларын бир себетке чогултуп, ыңгайлуу сатып ал.",
    shopNow:"Сатып алууну баштоо", benefit1:"Ишенимдүү сунуштар", benefit1Text:"Ар кандай спорт дүкөндөрүнүн товарлары",
    benefit2:"Бир себет", benefit2Text:"Бир нече сатуучудан чогуу сатып алуу",
    benefit3:"Кеңири тандоо", benefit3Text:"Жабдуудан машыгуу шаймандарына чейин",
    inStock:"Бар", outOfStock:"Жок", som:"сом", details:"Кененирээк",
    noProducts:"Азырынча товарлар жок. Кийинчерээк кириңиз.", loading:"Товарлар жүктөлүүдө…",
    error:"Товарларды жүктөө мүмкүн болгон жок. Серверди текшериңиз.",
    footerText:"Спорт, кыймыл жана жаңы жетишкендиктер үчүн платформа.",
    customer:"Кардарларга", about:"SportHub жөнүндө", support:"Колдоо",
    allRights:"Бардык укуктар корголгон.", result:"Товар табылды", emptySearch:"Сурамыңыз боюнча товар табылган жок.",
    filters:"Чыпкалар", sort:"Иреттөө", newest:"Жаңылары биринчи", priceLow:"Арзаны биринчи", priceHigh:"Кымбаты биринчи",
    all:"Баары", clear:"Тазалоо",
    statStores:"Дүкөн", statProducts:"Товар", left:"Калды", contactsSoon:"Байланыштар жакында",
    heroFloatTitle:"СЕНИН АРТЫКЧЫЛЫГЫҢ", heroFloatText:"Жабдын. Чык. Алга жыл.",
    kExplore:"01 / БАГЫТТАР", kBrands:"ТАНДАЛГАН БРЕНДДЕР", kPicks:"02 / ТАНДОО",
    kPlatform:"БИР ПЛАТФОРМА. КӨП ДҮКӨН.", kMoving:"03 / КЫЙМЫЛДА",
    trainDifferent:"МАШЫК ЖАҢЫЧА.", territory1:"СПОРТ —", territory2:"СЕНИН МЕЙКИНДИГИҢ.", exploreMore:"БАРДЫГЫН КӨРҮҮ"
  },
  en: {
    marketplace:"SPORTS MARKETPLACE", announcement:"Everything for sport, all in one place",
    home:"Home", catalog:"Catalog", categories:"Categories", popular:"Popular",
    seller:"Become a seller", search:"Search products, brands and gear",
    account:"Account", favorites:"Favorites", cart:"Cart", language:"Language",
    heroEyebrow:"GEAR UP FOR YOUR PACE", heroTitle:"YOUR GAME.", heroAccent:"YOUR RULES.",
    heroText:"Discover sports gear for training, competition and active living. Explore products from multiple stores on one platform.",
    explore:"Explore catalog", discover:"Choose your sport", categoriesTitle:"Find your sport",
    categoriesText:"Equipment and essentials for every move.",
    popularTitle:"Community picks", popularText:"Products to help you move further.",
    allProducts:"All products", brandsTitle:"Brands you trust",
    marketplaceTitle:"More stores. More choice.",
    marketplaceText:"Combine products from different sellers in one cart and shop with ease.",
    shopNow:"Start shopping", benefit1:"Trusted offers", benefit1Text:"Products from multiple sports stores",
    benefit2:"One cart", benefit2Text:"Shop from multiple sellers together",
    benefit3:"More to explore", benefit3Text:"From apparel to training equipment",
    inStock:"In stock", outOfStock:"Out of stock", som:"KGS", details:"Details",
    noProducts:"No products available yet. Check back soon.", loading:"Loading products…",
    error:"Could not load products. Check that the API server is running.",
    footerText:"A platform for sport, movement and new achievements.",
    customer:"For customers", about:"About SportHub", support:"Support",
    allRights:"All rights reserved.", result:"Products found", emptySearch:"No products match your search.",
    filters:"Filters", sort:"Sort by", newest:"Newest first", priceLow:"Price: low to high", priceHigh:"Price: high to low",
    all:"All", clear:"Clear",
    statStores:"Stores", statProducts:"Products", left:"Only", contactsSoon:"Contacts coming soon",
    heroFloatTitle:"FIND YOUR EDGE", heroFloatText:"Gear up. Get out. Go further.",
    kExplore:"01 / EXPLORE", kBrands:"SELECTED LABELS", kPicks:"02 / COMMUNITY PICKS",
    kPlatform:"ONE PLATFORM. MANY STORES.", kMoving:"03 / KEEP MOVING",
    trainDifferent:"TRAIN DIFFERENT.", territory1:"SPORT IS", territory2:"YOUR TERRITORY.", exploreMore:"EXPLORE MORE"
  }
};

const LanguageContext = createContext(null);
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("sporthub_language");
    return ["ru", "kg", "en"].includes(saved) ? saved : "ru";
  });
  useEffect(() => {
    localStorage.setItem("sporthub_language", language);
    document.documentElement.lang = language;
  }, [language]);
  const value = useMemo(() => ({
    language, setLanguage,
    t: (key) => translations[language][key] ?? translations.ru[key] ?? key
  }), [language]);
  return createElement(LanguageContext.Provider, { value }, children);
}
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
