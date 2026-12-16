import { Goal, Dumbbell, Basketball, Footprints, Volleyball } from "lucide-react";

// aliases — как категория может называться в базе (backend Category.name)
export const sportCategories = [
  { key: "football", aliases: ["football", "футбол"], tone: "lime", icon: Goal,
    name: { ru: "Футбол", kg: "Футбол", en: "Football" },
    desc: { ru: "Мячи, бутсы и экипировка", kg: "Топ, бутсы жана жабдуу", en: "Balls, boots and equipment" },
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=85" },
  { key: "fitness", aliases: ["fitness", "фитнес"], tone: "orange", icon: Dumbbell,
    name: { ru: "Фитнес", kg: "Фитнес", en: "Fitness" },
    desc: { ru: "Для зала и домашних тренировок", kg: "Зал жана үй машыгуулары үчүн", en: "For gym and home workouts" },
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=85" },
  { key: "basketball", aliases: ["basketball", "баскетбол"], tone: "blue", icon: Basketball,
    name: { ru: "Баскетбол", kg: "Баскетбол", en: "Basketball" },
    desc: { ru: "Для игры на любой площадке", kg: "Ар бир аянтча үчүн", en: "For every court" },
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=900&q=85" },
  { key: "running", aliases: ["running", "бег", "чуркоо"], tone: "purple", icon: Footprints,
    name: { ru: "Бег", kg: "Чуркоо", en: "Running" },
    desc: { ru: "Обувь и аксессуары", kg: "Бут кийим жана аксессуарлар", en: "Shoes and accessories" },
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=900&q=85" },
  { key: "volleyball", aliases: ["volleyball", "волейбол"], tone: "red", icon: Volleyball,
    name: { ru: "Волейбол", kg: "Волейбол", en: "Volleyball" },
    desc: { ru: "Экипировка для команды", kg: "Команда үчүн жабдуу", en: "Team equipment" },
    image: "https://images.unsplash.com/photo-1592656094267-764a45160876?w=900&q=85" },
];

const norm = (s) => String(s ?? "").trim().toLowerCase();

// Находит категорию из API по id / slug / названию / ключу вида "football"
export function findCategory(value, apiCategories) {
  const v = norm(value);
  if (!v) return null;
  const direct = apiCategories.find(
    (c) => norm(c.id) === v || norm(c.slug) === v || norm(c.name) === v
  );
  if (direct) return direct;
  const sport = sportCategories.find((s) => s.key === v || s.aliases.includes(v));
  if (!sport) return null;
  return apiCategories.find((c) => sport.aliases.some((a) => norm(c.name).includes(a))) || null;
}
