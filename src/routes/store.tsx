import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useCurrency } from "@/lib/currency";
import {
  CheckCircle2,
  ExternalLink,
  Heart,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import cultureImg from "@/assets/culture.jpg";
import takinMartLogo from "@/assets/takin-mart-logo.jpg";
import { buildWhatsAppUrl, useSiteSettings } from "@/lib/site-store";

export const Route = createFileRoute("/store")({
  component: CraftStorePage,
  head: () => ({
    meta: [
      { title: "TakinMart Bhutan Store | Authentic Himalayan Harvest & Master Crafts" },
      {
        name: "description",
        content:
          "Official TakinMart & Golden Takin Holidays Himalayan Store. Direct sourcing of high-altitude Cordyceps, wild Puthka honey, pure Shilajit, organic Lakadong turmeric, handwoven Bumthang Yathra woolens, and consecrated thangkas from Bhutan.",
      },
      { property: "og:title", content: "TakinMart Bhutan Store — Handcrafted in the Himalayas" },
    ],
  }),
});

interface StoreItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: "honey" | "wellness" | "pantry" | "crafts";
  categoryLabel: string;
  origin: string;
  artisanGroup: string;
  priceUSD: number;
  rating: number;
  reviewsCount: number;
  description: string;
  unit: string;
  details: string[];
  imageUrl: string;
  badge?: string;
  certification: string;
}

const TAKINMART_PRODUCTS: StoreItem[] = [
  {
    id: "jinlab-bhutanese-shilajit",
    slug: "jinlab-bhutanese-shilajit",
    name: "Pure Himalayan Bhutanese Shilajit Resin",
    tagline: "Harvested at 4,500m+ · 70%+ Fulvic Acid",
    category: "wellness",
    categoryLabel: "High-Altitude Wellness",
    origin: "High Alpine Glaciers, Bhutan",
    artisanGroup: "Jinlab Agro Products & Highland Foragers",
    priceUSD: 21,
    rating: 5.0,
    reviewsCount: 49,
    description:
      "Pure Grade-A Himalayan Shilajit resin wild-harvested at extreme altitudes above 4,500 meters in the pristine Bhutanese Himalayas. Purified with traditional herbal decoctions, containing over 85 trace ionic minerals and 70%+ bioactive fulvic acid for stamina, cognitive clarity, and vitality.",
    unit: "20g Jar",
    details: ["70%+ Bioactive Fulvic Acid", "85+ Trace Ionic Minerals", "Traditional Shodhana Purified", "Heavy Metal Tested & Certified"],
    imageUrl: "/products/jinlab-bhutanese-shilajit.png",
    badge: "Bestseller",
    certification: "Bhutan Department of Agriculture Verified",
  },
  {
    id: "jinlab-cordyceps-honey",
    slug: "jinlab-cordyceps-honey",
    name: "Jinlab Cordyceps Infused Wild Honey",
    tagline: "Raw mountain honey infused with wild Cordyceps",
    category: "honey",
    categoryLabel: "Wild Honey",
    origin: "Bumthang Valley & Lunana",
    artisanGroup: "Bumthang Beekeepers Collective",
    priceUSD: 18,
    rating: 5.0,
    reviewsCount: 51,
    description:
      "Raw, cold-extracted wildflower honey from subalpine Bumthang, enriched with certified wild-harvested Cordyceps Sinensis. An extraordinary morning vitality elixir that bolsters natural immunity, lung capacity, and stamina.",
    unit: "250g Jar",
    details: ["100% Raw Wildflower Nectar", "Genuine Cordyceps Sinensis Infusion", "Cold-Extracted & Unheated", "Zero Additives or Artificial Sugars"],
    imageUrl: "/products/jinlab-cordyceps-honey.png",
    badge: "Royal Favorite",
    certification: "Authentic Himalayan Bio-Seal",
  },
  {
    id: "jinlab-stingless-bee-puthka-honey",
    slug: "jinlab-stingless-bee-puthka-honey",
    name: "Rare Stingless-Bee Puthka Honey",
    tagline: "Medicinal Melipona nectar · Extraordinary antioxidants",
    category: "honey",
    categoryLabel: "Wild Honey",
    origin: "Subtropical Virgin Forests, Tsirang",
    artisanGroup: "Tsirang Indigenous Foragers",
    priceUSD: 30,
    rating: 5.0,
    reviewsCount: 38,
    description:
      "Ultra-rare medicinal honey produced by tiny stingless Meliponini bees that forage on medicinal tree saps and forest botanicals. Distinctively tangy with high propolis content, celebrated for respiratory healing and tissue restoration.",
    unit: "100ml Bottle",
    details: ["Meliponini Stingless Bee Species", "Natural Antimicrobial Propolis", "Citrus & Resin Nuances", "Rare Small-Batch Harvest"],
    imageUrl: "/products/jinlab-stingless-bee-puthka-honey.png",
    badge: "Ultra Rare",
    certification: "Protected Forest Bio-Certificate",
  },
  {
    id: "jinlab-premium-multi-flora-honey",
    slug: "jinlab-premium-multi-flora-honey",
    name: "Premium Multi-Flora Highland Honey",
    tagline: "Native Apis cerana bees · Pure subalpine nectar",
    category: "honey",
    categoryLabel: "Wild Honey",
    origin: "Bumthang Valley (2,800m)",
    artisanGroup: "Highland Apiaries Alliance",
    priceUSD: 11,
    rating: 4.9,
    reviewsCount: 67,
    description:
      "Unfiltered golden nectar gathered by native Himalayan bees foraging across white clover, wild apple blossoms, and mountain herbs. Retains all living floral pollen and beneficial digestive enzymes.",
    unit: "250g Jar",
    details: ["Native Apis cerana Himalayan Bees", "Living Pollen & Propolis Intact", "Rich Herbal Floral Aroma", "Unpasteurized & Pure"],
    imageUrl: "/products/jinlab-premium-multi-flora-honey.png",
    badge: "Gold Medal",
    certification: "Bhutan Agro Organic Seal",
  },
  {
    id: "jinlab-himalayan-cordyceps-herbal-tea",
    slug: "jinlab-himalayan-cordyceps-herbal-tea",
    name: "Himalayan Cordyceps Herbal Tea",
    tagline: "Restorative high-altitude botanical infusion",
    category: "wellness",
    categoryLabel: "High-Altitude Wellness",
    origin: "High Valleys, Bhutan",
    artisanGroup: "Jinlab Herbal Masters",
    priceUSD: 11,
    rating: 4.9,
    reviewsCount: 40,
    description:
      "Delicately blended highland herbal infusion pairing real Cordyceps Sinensis with Bhutanese mint and alpine herbs. Soothing, earthy, naturally caffeine-free, and ideal for evening relaxation and altitude acclimatization.",
    unit: "20 Pyramid Sachets (30g)",
    details: ["Wild Lunana Cordyceps Extract", "Naturally Caffeine-Free", "High Elevation Herbs", "Eco-Friendly Biodegradable Sachets"],
    imageUrl: "/products/jinlab-cordyceps-tea-front.png",
    badge: "New",
    certification: "Carbon-Neutral Grown",
  },
  {
    id: "jinlab-lakadong-turmeric-powder",
    slug: "jinlab-lakadong-turmeric-powder",
    name: "Organic Lakadong Turmeric Powder",
    tagline: "Highest Curcumin 7–9% · Pure volcanic mountain soil",
    category: "pantry",
    categoryLabel: "Mountain Pantry",
    origin: "Tsirang / Samdrup Jongkhar, Bhutan",
    artisanGroup: "Organic Farming Cooperatives",
    priceUSD: 5,
    rating: 4.9,
    reviewsCount: 58,
    description:
      "World-famous Lakadong variety prized for containing up to triple the curcumin concentration of regular turmeric. Deep amber hue, intense aroma, and unmatched anti-inflammatory potency.",
    unit: "250g Jar",
    details: ["7–9% Tested Curcumin Purity", "Pesticide & Chemical Free", "Stone-Ground Preservation", "Air-Tight Protective Packaging"],
    imageUrl: "/products/p-mustard-oil.jpg",
    badge: "High Curcumin",
    certification: "Certified Organic — Product of Bhutan",
  },
  {
    id: "jinlab-golden-trio-capsules",
    slug: "jinlab-golden-trio-capsules",
    name: "Golden Trio Vitality Capsules",
    tagline: "Turmeric · Highland Ginger · Black Pepper",
    category: "wellness",
    categoryLabel: "High-Altitude Wellness",
    origin: "Tsirang, Bhutan",
    artisanGroup: "Jinlab Agro Formulations",
    priceUSD: 25,
    rating: 5.0,
    reviewsCount: 32,
    description:
      "Master synergy formula: Lakadong turmeric and spicy mountain ginger paired with piperine from black pepper to increase nutrient bioavailability by up to 2,000%. 100% plant-based vegetarian pullulan capsules.",
    unit: "60 Capsules",
    details: ["Maximum Bioavailability Blend", "Joint Flexibility & Anti-Inflammatory", "Pullulan Vegan Plant Capsules", "Zero Fillers or Silicon Dioxide"],
    imageUrl: "/products/jinlab-organic-turmeric-capsules.png",
    badge: "Synergy Formula",
    certification: "Bhutan Department of Traditional Medicine Formulated",
  },
  {
    id: "jinlab-organic-black-turmeric-capsules",
    slug: "jinlab-organic-black-turmeric-capsules",
    name: "Organic Black Turmeric Capsules",
    tagline: "Curcuma Caesia · Rare sacred blue-black rhizome",
    category: "wellness",
    categoryLabel: "High-Altitude Wellness",
    origin: "Pristine Valleys, Bhutan",
    artisanGroup: "Highland Herbalists",
    priceUSD: 16,
    rating: 5.0,
    reviewsCount: 24,
    description:
      "One of the most sacred and rare rhizomes in Tibetan Sowa Rigpa healing. Curcuma Caesia has a distinct blue-violet interior rich in natural camphor, essential oils, and potent antioxidants for respiratory and cellular defense.",
    unit: "60 Capsules",
    details: ["Rare Curcuma Caesia Variety", "High Camphor & Polyphenols", "Single-Origin Soil Sourced", "Vegetarian Pullulan Capsules"],
    imageUrl: "/products/jinlab-organic-black-turmeric-capsules.png",
    badge: "Sacred Herb",
    certification: "Certified Organic Bhutan",
  },
  {
    id: "jinlab-black-ginger-capsules",
    slug: "jinlab-black-ginger-capsules",
    name: "Himalayan Black Ginger Capsules",
    tagline: "Kaempferia parviflora · Natural vigor & stamina",
    category: "wellness",
    categoryLabel: "High-Altitude Wellness",
    origin: "Subtropical Foothills, Bhutan",
    artisanGroup: "Jinlab Botanical Research",
    priceUSD: 14,
    rating: 4.9,
    reviewsCount: 29,
    description:
      "Known as Thai Ginseng / Himalayan Krachaidum, this purple-black root improves peripheral circulation, cellular energy synthesis (AMPK activation), and sustained stamina for hikers and athletes.",
    unit: "60 Capsules",
    details: ["Natural Nitric Oxide Precursor", "AMPK Metabolic Activation", "High Mountain Soil Grown", "Standardized Bioactive Flavones"],
    imageUrl: "/products/jinlab-black-ginger-capsules.png",
    badge: "Energy & Stamina",
    certification: "Pure Botanical Extract",
  },
  {
    id: "jinlab-chirata-detox-capsules",
    slug: "jinlab-chirata-detox-capsules",
    name: "Chirata Detox & Liver Capsules",
    tagline: "Swertia Chirayita · Revered Himalayan bitter tonic",
    category: "wellness",
    categoryLabel: "High-Altitude Wellness",
    origin: "Tsirang, Bhutan",
    artisanGroup: "Jinlab Agro Products",
    priceUSD: 12,
    rating: 4.8,
    reviewsCount: 37,
    description:
      "Swertia Chirayita is the premier bitter herb of the Himalayas, celebrated for clearing heat, stimulating healthy bile production, and supporting deep hepatic liver detoxification.",
    unit: "60 Capsules",
    details: ["Pure Swertia Chirayita Herb", "Traditional Liver Cleansing Tonic", "Supports Healthy Blood Sugar", "Gentle Daily Digestive Reset"],
    imageUrl: "/products/jinlab-chirata-detox-capsules.png",
    badge: "Deep Detox",
    certification: "Traditional Medicine Standard",
  },
  {
    id: "jinlab-avocado-jam",
    slug: "jinlab-avocado-jam",
    name: "Artisanal Pure Avocado Fruit Spread",
    tagline: "60% Fresh Bhutanese Avocados · Smooth & nutrient dense",
    category: "pantry",
    categoryLabel: "Mountain Pantry",
    origin: "Tsirang Orchard Terraces",
    artisanGroup: "Tsirang Women's Food Guild",
    priceUSD: 30,
    rating: 4.9,
    reviewsCount: 22,
    description:
      "A culinary breakthrough made in small batches with 60% luscious organic avocados grown in Bhutan's sun-drenched valleys. Naturally smooth, buttery, lightly sweetened with pure cane sugar and a hint of lime.",
    unit: "220g Jar",
    details: ["60% Fresh Tree-Ripened Avocados", "Zero Preservatives or Pectin", "Rich in Monounsaturated Fats", "Exquisite on Sourdough Toast"],
    imageUrl: "/products/jinlab-avocado-jam.png",
    badge: "Gourmet Spread",
    certification: "Handcrafted in Small Batches",
  },
  {
    id: "jinlab-natural-red-kiwi-jam",
    slug: "jinlab-natural-red-kiwi-jam",
    name: "Natural Red Kiwi Artisanal Jam",
    tagline: "Ruby-red mountain kiwis · Berry sweetness",
    category: "pantry",
    categoryLabel: "Mountain Pantry",
    origin: "Organic Valleys, Bhutan",
    artisanGroup: "Tsirang Artisanal Preserves",
    priceUSD: 7,
    rating: 4.8,
    reviewsCount: 19,
    description:
      "Prepared from rare red-centered kiwis grown in Bhutan's clean valleys. Sweet berry-like flavor profile naturally high in vitamin C, with a vibrant crimson color and delightful aroma.",
    unit: "220g Jar",
    details: ["Rare Red-Fleshed Kiwi Cultivar", "High Vitamin C Content", "Low Temperature Cooked", "Handmade in Copper Kettles"],
    imageUrl: "/products/jinlab-natural-red-kiwi-jam.png",
    badge: "Artisanal",
    certification: "Pure Fruit Preserve Seal",
  },
  {
    id: "jinlab-dalle-garlic-pickle",
    slug: "jinlab-dalle-garlic-pickle",
    name: "Traditional Dalle Garlic Pickle",
    tagline: "Whole mountain garlic & fiery Dalle cherry chillies",
    category: "pantry",
    categoryLabel: "Mountain Pantry",
    origin: "Tsirang, Bhutan",
    artisanGroup: "Traditional Home Kitchens",
    priceUSD: 4.5,
    rating: 4.7,
    reviewsCount: 28,
    description:
      "Whole peeled cloves of mountain garlic aged in cold-pressed mustard oil with fiery round Dalle peppers, fenugreek, and roasted cumin. The ultimate accompaniment to Bhutanese meals.",
    unit: "200g Jar",
    details: ["Cold-Pressed Mustard Oil Aged", "Native Dalle Khursani Chilies", "Whole Garlic Cloves", "Authentic Spicy Tang"],
    imageUrl: "/products/jinlab-dalle-garlic-pickle.png",
    badge: "Spicy",
    certification: "Authentic Bhutanese Recipe",
  },
  {
    id: "jinlab-fire-balls-dalle-paste-pickle",
    slug: "jinlab-fire-balls-dalle-paste-pickle",
    name: "Fire Balls Dalle Paste Pickle",
    tagline: "Fiery Dalle cherry pepper purée with mountain spices",
    category: "pantry",
    categoryLabel: "Mountain Pantry",
    origin: "Tsirang, Bhutan",
    artisanGroup: "Jinlab Master Condiments",
    priceUSD: 5.5,
    rating: 4.8,
    reviewsCount: 45,
    description:
      "Pure crushed Dalle cherry chillies slow-simmered into an intense, fiery condiment. Irresistible on momos, curries, roast meats, and traditional noodle soups.",
    unit: "200g Jar",
    details: ["Intense Fire & Fragrance", "100% Native Dalle Peppers", "Traditional Spicing", "No Synthetic Colors"],
    imageUrl: "/products/jinlab-fire-balls-dalle-paste-pickle.png",
    badge: "Extra Hot",
    certification: "Tsirang Valley Harvest",
  },
  {
    id: "bhutan-heritage-red-rice",
    slug: "bhutan-heritage-red-rice",
    name: "Bhutanese Heritage Organic Red Rice",
    tagline: "Mineral-rich glacial soil · Nutty flavor and ruby bran",
    category: "pantry",
    categoryLabel: "Mountain Pantry",
    origin: "Paro & Punakha Valleys",
    artisanGroup: "Heritage Rice Farmers Guild",
    priceUSD: 7,
    rating: 4.9,
    reviewsCount: 76,
    description:
      "The staple grain of the Kingdom, irrigated by high-altitude glacial snowmelt. Retains its nutritious red bran layer, providing natural magnesium, fiber, and a satisfying nutty chew.",
    unit: "1kg Cloth Bag",
    details: ["Glacial Snowmelt Irrigated", "Nutty Earthy Texture", "Rich in Iron & Antioxidants", "Semi-Milled Whole Grain"],
    imageUrl: "/products/p-red-rice.jpg",
    badge: "National Heritage",
    certification: "Bhutan Agricultural Product Seal",
  },
  {
    id: "bumthang-yathra-pure-wool-blanket",
    slug: "bumthang-yathra-pure-wool-blanket",
    name: "Authentic Bumthang Yathra Pure Wool Blanket",
    tagline: "Handspun sheep wool · Ancient diamond geometric weave",
    category: "crafts",
    categoryLabel: "Master Crafts",
    origin: "Chumey Valley, Bumthang",
    artisanGroup: "Chumey Weavers Cooperative & HAB",
    priceUSD: 115,
    rating: 5.0,
    reviewsCount: 38,
    description:
      "Handspun and handwoven pure highland sheep wool blanket featuring ancient geometric diamond motifs dyed with natural walnut bark, madder root, and wild indigo. Exceptionally warm, durable, and heirloom-quality.",
    unit: "Size: 220cm × 140cm",
    details: ["100% Highland Sheep Wool", "Natural Botanical Pigment Dyes", "Hand-Woven on Backstrap Looms", "Handicraft Association Certified"],
    imageUrl: "/products/p-buckwheat.jpg",
    badge: "Heirloom Craft",
    certification: "Handicraft Association of Bhutan (HAB)",
  },
  {
    id: "royal-lhuentse-kishuthara-silk-scarf",
    slug: "royal-lhuentse-kishuthara-silk-scarf",
    name: "Royal Lhuentse Kishuthara Silk Scarf",
    tagline: "Crowning jewel of Bhutanese royal weaving",
    category: "crafts",
    categoryLabel: "Master Crafts",
    origin: "Khoma Village, Lhuentse",
    artisanGroup: "Khoma Women Weavers Association",
    priceUSD: 198,
    rating: 5.0,
    reviewsCount: 34,
    description:
      "The most prestigious textile art of the Kingdom: intricate supplementary-weft patterning woven on backstrap looms taking up to 4 months of meticulous handwork. Sourced from the ancestral seat of the Royal Dynasty.",
    unit: "Pure Silk (180cm × 45cm)",
    details: ["Pure Raw Mulberry Silk", "Intricate Supplementary Weft", "Museum-Grade Artistry", "Signed by Master Weaver"],
    imageUrl: "/products/p-suja.jpg",
    badge: "Royal Collection",
    certification: "Royal Weavers Guild Verification",
  },
  {
    id: "medicine-buddha-mineral-pigment-thangka",
    slug: "medicine-buddha-mineral-pigment-thangka",
    name: "Medicine Buddha Mineral Pigment Thangka",
    tagline: "Consecrated sacred canvas painted with crushed lapis & 24K gold",
    category: "crafts",
    categoryLabel: "Master Crafts",
    origin: "Thimphu Monastic Valley",
    artisanGroup: "Zorig Chusum Master Artists",
    priceUSD: 340,
    rating: 5.0,
    reviewsCount: 42,
    description:
      "Sacred Himalayan devotional canvas painted strictly according to traditional iconographic proportions using crushed lapis lazuli, cinnabar, malachite, and 24-karat pure gold leaf. Framed in authentic Bhutanese silk brocade.",
    unit: "Canvas (65cm × 45cm)",
    details: ["Crushed Gemstones & 24K Gold Leaf", "Consecrated by Monastic Body", "Traditional Silk Brocade Border", "Authenticity Certificate Included"],
    imageUrl: "/products/p-cordyceps.jpg",
    badge: "Consecrated Art",
    certification: "Institute for Zorig Chusum Consecration",
  },
];

export function CraftStorePage() {
  const { formatPrice } = useCurrency();
  const settings = useSiteSettings();
  const [selectedCat, setSelectedCat] = useState<string>("all");

  const filtered =
    selectedCat === "all"
      ? TAKINMART_PRODUCTS
      : TAKINMART_PRODUCTS.filter((p) => p.category === selectedCat);

  const handleWhatsAppInquiry = (item: StoreItem) => {
    const text = `Hello Golden Takin / TakinMart team, I am interested in purchasing "${item.name}" (${item.unit}, approx ${formatPrice(item.priceUSD)}). Could you please assist me with availability and international delivery?`;
    const url = buildWhatsAppUrl(settings.whatsappNumber || "+918514889385", text);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero
        eyebrow="Official TakinMart & Golden Takin Sourcing Alliance"
        title="Authentic Bhutanese Harvest & Master Crafts"
        subtitle="Genuine Himalayan Shilajit, rare Puthka honey, organic cordyceps tea, handwoven Yathra woolens, and consecrated sacred art direct from master cottage artisans across the Kingdom."
        image={cultureImg}
      />

      <div className="mx-auto max-w-[1500px] px-4 py-12 sm:px-6">
        {/* TakinMart Partnership Banner */}
        <div className="mb-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-gold/40 bg-gradient-to-r from-gold/20 via-gold/10 to-card p-6 shadow-card sm:p-8 lg:flex-row">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <img
              src={takinMartLogo}
              alt="Takin Mart"
              className="h-16 w-16 shrink-0 rounded-2xl border border-gold/40 bg-white object-contain p-1 shadow-sm"
            />
            <div>
              <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-gold sm:justify-start">
                <ShieldCheck className="h-4 w-4" /> Official TakinMart Sourcing Alliance
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl">
                Authentic Products from TakinMart &amp; Bhutan Agro Cooperatives
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Every jar of wild honey, vial of Himalayan shilajit, and handwoven blanket supports traditional mountain beekeepers and rural craftspeople. Delivered worldwide with guaranteed authenticity certificates.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-3 sm:flex-row">
            <a
              href="tel:+919874717676"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-xs font-semibold text-foreground transition hover:border-gold hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              <span>India Desk: +91-9874717676</span>
            </a>
            <div className="text-center sm:text-right">
              <div className="text-[10px] font-bold uppercase text-muted-foreground">Special Guest Promo Code</div>
              <div className="font-mono text-sm font-bold text-gold">WSUKSU26 (10% Off)</div>
            </div>
            <a
              href="https://takinmart.bt/shop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-xs font-bold text-slate-950 shadow-md transition hover:scale-105 hover:bg-gold/90 sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Explore TakinMart Online</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {[
            { id: "all", label: "All Authentic Treasures" },
            { id: "honey", label: "Wild Honey & Bee Products" },
            { id: "wellness", label: "High-Altitude Wellness & Shilajit" },
            { id: "pantry", label: "Mountain Pantry & Spices" },
            { id: "crafts", label: "Handwoven Textiles & Sacred Art" },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                selectedCat === cat.id
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => {
            const takinMartUrl = item.slug.startsWith("jinlab-")
              ? `https://takinmart.bt/product/${item.slug}`
              : "https://takinmart.bt/shop";

            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card shadow-card transition-all duration-300 hover:border-gold/60 hover:shadow-gold"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden bg-secondary/40">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {item.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-gradient-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
                        {item.badge}
                      </span>
                    )}
                    <span className="absolute right-3 top-3 rounded-full border border-border bg-background/90 px-2.5 py-1 text-[10px] font-semibold text-foreground shadow-sm backdrop-blur-md">
                      {item.unit}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                      {item.categoryLabel} · {item.origin}
                    </div>
                    <h3 className="mt-1 line-clamp-1 font-display text-base font-bold text-foreground transition group-hover:text-gold">
                      {item.name}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs italic text-muted-foreground">
                      "{item.tagline}"
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.details.slice(0, 2).map((detail) => (
                        <span key={detail} className="rounded-md bg-muted px-2 py-0.5 text-[10px] text-foreground/80">
                          {detail}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <div className="flex items-center text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="font-semibold text-foreground">{item.rating.toFixed(1)}</span>
                      <span>({item.reviewsCount} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Price & Dual Actions */}
                <div className="mt-2 border-t border-border/50 p-5 pt-0">
                  <div className="mb-3 flex items-baseline justify-between pt-3">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Direct Price</div>
                      <div className="font-display text-xl font-extrabold text-foreground">
                        {formatPrice(item.priceUSD)}
                      </div>
                    </div>
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Authentic
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleWhatsAppInquiry(item)}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-500 hover:text-white"
                      title="Inquire directly on WhatsApp"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Inquire</span>
                    </button>

                    <a
                      href={takinMartUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-gold px-3 py-2.5 text-xs font-bold text-primary-foreground shadow-sm transition hover:shadow-gold"
                      title="Order on TakinMart platform"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>TakinMart</span>
                      <ExternalLink className="h-3 w-3 opacity-75" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Delivery Guarantee Banner */}
        <div className="mt-16 grid gap-6 rounded-3xl border border-border bg-card p-6 text-center shadow-card sm:p-8 md:grid-cols-3 md:text-left">
          <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Truck className="h-6 w-6" />
            </span>
            <div>
              <div className="text-sm font-bold text-foreground">Express International Shipping</div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                Air freight dispatch directly from Paro / Thimphu to your doorstep worldwide.
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold/20 text-gold">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <div className="text-sm font-bold text-foreground">100% Origin Guaranteed</div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                Certified by Bhutan Agriculture &amp; Food Regulatory Authority (BAFRA).
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600">
              <Heart className="h-6 w-6" />
            </span>
            <div>
              <div className="text-sm font-bold text-foreground">Empowering Highland Farmers</div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                Fair trade revenue returns directly to rural herders and master cottage artisans.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
