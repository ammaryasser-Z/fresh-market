export type Unit = "piece" | "kg";

export type Category = {
  slug: string;
  name: string;
  shortName: string;
  color: string;
  tone: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  unitPrices: Partial<Record<Unit, number>>;
  originalPrice?: number;
  tag?: string;
  featured?: boolean;
};

export const categories: Category[] = [
  { slug: "fruits", name: "الفواكه", shortName: "فواكه", color: "#f6d9cd", tone: "#8c4633" },
  { slug: "vegetables", name: "الخضروات", shortName: "خضروات", color: "#d9e8ca", tone: "#456d37" },
  { slug: "meat", name: "اللحوم والدواجن", shortName: "لحوم", color: "#f1d2c8", tone: "#8e483d" },
  { slug: "dairy", name: "الألبان والأجبان", shortName: "ألبان", color: "#e4e6d2", tone: "#546246" },
  { slug: "bakery", name: "المخبوزات", shortName: "مخبوزات", color: "#eedfc1", tone: "#77592d" },
  { slug: "frozen", name: "الأطعمة المجمدة", shortName: "مجمدات", color: "#d5e7e5", tone: "#386b69" },
  { slug: "drinks", name: "المشروبات", shortName: "مشروبات", color: "#dce8c8", tone: "#557343" },
  { slug: "snacks", name: "التسالي", shortName: "تسالي", color: "#f1dec0", tone: "#875d29" },
  { slug: "cleaning", name: "المنظفات", shortName: "منظفات", color: "#d8e6df", tone: "#426a58" },
  { slug: "care", name: "العناية الشخصية", shortName: "عناية", color: "#eed9d7", tone: "#814c4a" },
];

const photos = {
  fruit: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=85",
  vegetables: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=85",
  meat: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=85",
  dairy: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=800&q=85",
  bakery: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85",
  frozen: "https://images.unsplash.com/photo-1579113800032-c38bd7635818?auto=format&fit=crop&w=800&q=85",
  drinks: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=85",
  snacks: "https://images.unsplash.com/photo-1621939514649-280e2aaac7f2?auto=format&fit=crop&w=800&q=85",
  cleaning: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=800&q=85",
  care: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85",
};

export const products: Product[] = [
  { id: "P001", name: "موز بلدي ناضج", category: "fruits", description: "موز طازج وحلو المذاق، مختار بعناية من مزارعنا اليومية.", image: photos.fruit, unitPrices: { kg: 8.5, piece: 1.5 }, originalPrice: 10, tag: "الأكثر طلباً", featured: true },
  { id: "P002", name: "فراولة طازجة", category: "fruits", description: "فراولة حمراء عطرية بقطف الصباح، مثالية للفطور والحلويات.", image: photos.fruit, unitPrices: { kg: 18 }, originalPrice: 22, tag: "خصم ١٨٪", featured: true },
  { id: "P003", name: "تفاح أحمر فاخر", category: "fruits", description: "تفاح مقرمش وحلو، غني بالنكهة ومناسب كوجبة خفيفة.", image: photos.fruit, unitPrices: { kg: 14, piece: 3 }, featured: true },
  { id: "P004", name: "طماطم كرزية", category: "vegetables", description: "طماطم صغيرة غنية بالعصارة، طعمها رائع في السلطات.", image: photos.vegetables, unitPrices: { kg: 11 }, tag: "طازج اليوم", featured: true },
  { id: "P005", name: "خيار بلدي", category: "vegetables", description: "خيار أخضر مقرمش من المزرعة، يقطف يومياً ليصلك طازجاً.", image: photos.vegetables, unitPrices: { kg: 6.5, piece: 1 }, originalPrice: 8, featured: true },
  { id: "P006", name: "أفوكادو ناضج", category: "vegetables", description: "أفوكادو كريمي بقوام مثالي للتوست والسلطات.", image: photos.vegetables, unitPrices: { kg: 24, piece: 7 }, tag: "موسمي" },
  { id: "P007", name: "صدر دجاج طازج", category: "meat", description: "صدر دجاج طازج منزوع العظم والجلد، محفوظ بالتبريد.", image: photos.meat, unitPrices: { kg: 32 }, originalPrice: 37, tag: "خصم ١٣٪", featured: true },
  { id: "P008", name: "لحم بقري مكعبات", category: "meat", description: "لحم بقري طري من قطع مختارة، مناسب للطبخ واليخنات.", image: photos.meat, unitPrices: { kg: 48 }, featured: true },
  { id: "P009", name: "بيض المزرعة الحر", category: "dairy", description: "بيض طازج من دجاج يتغذى طبيعياً، عبوة من ١٢ بيضة.", image: photos.dairy, unitPrices: { piece: 12 }, originalPrice: 14, featured: true },
  { id: "P010", name: "حليب كامل الدسم", category: "dairy", description: "حليب طازج كامل الدسم، غني بالكالسيوم والطعم الأصيل.", image: photos.dairy, unitPrices: { piece: 7 }, tag: "الأكثر طلباً" },
  { id: "P011", name: "لبنة كريمية", category: "dairy", description: "لبنة ناعمة بطعم غني، مصنوعة من حليب طازج محلي.", image: photos.dairy, unitPrices: { piece: 9.5 } },
  { id: "P012", name: "خبز حبوب كاملة", category: "bakery", description: "خبز طري مخبوز اليوم مع مزيج من الحبوب الكاملة.", image: photos.bakery, unitPrices: { piece: 8 }, tag: "مخبوز اليوم", featured: true },
  { id: "P013", name: "كرواسون بالزبدة", category: "bakery", description: "كرواسون هش بطبقات زبدة فرنسية، يخبز طازجاً كل صباح.", image: photos.bakery, unitPrices: { piece: 4.5 }, originalPrice: 5.5 },
  { id: "P014", name: "توت مشكل مجمد", category: "frozen", description: "خليط توت مجمد سريعاً للحفاظ على نكهته وقيمته الغذائية.", image: photos.frozen, unitPrices: { kg: 26, piece: 13 }, featured: true },
  { id: "P015", name: "بازلاء خضراء", category: "frozen", description: "بازلاء حلوة مجمدة في ذروة نضارتها، جاهزة للطبخ.", image: photos.frozen, unitPrices: { kg: 12 } },
  { id: "P016", name: "عصير برتقال طبيعي", category: "drinks", description: "عصير برتقال ١٠٠٪ دون سكر مضاف، معصور على البارد.", image: photos.drinks, unitPrices: { piece: 11 }, originalPrice: 13, featured: true },
  { id: "P017", name: "مياه غازية بالليمون", category: "drinks", description: "مياه فوارة منعشة بلمسة ليمون طبيعية.", image: photos.drinks, unitPrices: { piece: 5.5 } },
  { id: "P018", name: "لوز محمص خفيف", category: "snacks", description: "لوز مقرمش محمص دون زيت، وجبة خفيفة غنية بالطاقة.", image: photos.snacks, unitPrices: { kg: 64, piece: 16 }, featured: true },
  { id: "P019", name: "شوكولاتة داكنة ٧٠٪", category: "snacks", description: "شوكولاتة داكنة غنية بالكاكاو، مذاق عميق ومتوازن.", image: photos.snacks, unitPrices: { piece: 12 }, originalPrice: 15 },
  { id: "P020", name: "سائل جلي برائحة الليمون", category: "cleaning", description: "تنظيف فعال للأواني مع رائحة ليمون منعشة ولطيفة على اليدين.", image: photos.cleaning, unitPrices: { piece: 10.5 }, featured: true },
  { id: "P021", name: "منظف متعدد الاستخدام", category: "cleaning", description: "تركيبة عملية لتنظيف الأسطح اليومية في المنزل.", image: photos.cleaning, unitPrices: { piece: 15 } },
  { id: "P022", name: "شامبو بزيت الأرغان", category: "care", description: "شامبو لطيف بزيت الأرغان لترطيب الشعر ومنحه لمعاناً صحياً.", image: photos.care, unitPrices: { piece: 22 }, originalPrice: 27, featured: true },
  { id: "P023", name: "غسول يدين بالصبار", category: "care", description: "غسول يومي برغوة ناعمة وخلاصة الصبار المرطبة.", image: photos.care, unitPrices: { piece: 13.5 } },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getProductPrice(product: Product, unit: Unit) {
  return product.unitPrices[unit] ?? Object.values(product.unitPrices)[0] ?? 0;
}

export function getAvailableUnits(product: Product): Unit[] {
  return (Object.keys(product.unitPrices) as Unit[]).filter((unit) => product.unitPrices[unit] !== undefined);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("ar", { maximumFractionDigits: 2 }).format(value);
}