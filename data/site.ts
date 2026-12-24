export const site = {
  name: "Canton Butler",
  url: "https://cantonbutler.com",
  email: "hello@cantonbutler.com",
  instagram: "https://instagram.com/cantonbutler",
  facebook: "",
  youtube: "",
  tiktok: "",
  xiaohongshu: "",
  wechatName: "Amber",
  wechatUrl: "https://u.wechat.com/EIMSnhhwkmRO-2Zg0WxtNKA?s=2",
  wechatQr: "/wechat-qr.png",
  whatsappE164: "8613288208130",
  whatsappDisplay: "+86 132 8820 8130",
  whatsappPrefill:
    "Hello Canton Butler. I am planning a trip and would like to talk about a butler.",
  entitySentence:
    "Canton Butler is a private butler for travelers in Guangzhou, Foshan, Shenzhen, and Macau. Payments, reservations, translation, transport, and experiences are handled for a published fee.",
  tagline: "A private travel butler in southern China.",
  eyebrow: "Guangzhou · Foshan · Shenzhen · Macau",
  dayHours: 10,
  prices: {
    tripDesign: { from: 150, to: 400 },
    dayButler: { from: 300, to: 500 },
    remote: { amount: 79 },
  },
} as const;

export const areaServed = ["Guangzhou", "Foshan", "Shenzhen", "Macau"] as const;

export const sampleDay = {
  title: "One day in Foshan, two adults",
  lines: [
    "A host beside you for up to 10 hours",
    "Lion dance, a ceramics studio, and lunch nearby",
    "Your tickets and lunch are paid at the venue, on top of the day rate",
    "The host's own ticket or meal for that day, if needed, is paid separately",
  ],
} as const;

export const priceMovers = [
  "A day in Shenzhen or Macau, because of the train or the border",
  "Hours beyond the agreed day",
  "A larger party than the one quoted",
  "A public holiday or a Canton Fair date",
] as const;

export const services = [
  {
    slug: "trip-design",
    href: "/services/trip-design/",
    name: "Trip design",
    menu: "A day-by-day plan, booked before you leave.",
  },
  {
    slug: "day-butler",
    href: "/services/day-butler/",
    name: "Day butler",
    menu: "A host beside you, all day.",
    flagship: true,
  },
  {
    slug: "remote-support",
    href: "/services/remote-support/",
    name: "Remote support",
    menu: "Help before you fly, and WhatsApp on the trip.",
  },
] as const;

export const navExperiences = [
  {
    slug: "guangzhou",
    name: "Guangzhou",
    href: "/experiences/guangzhou/",
    items: [
      { title: "Morning tea", href: "/experiences/guangzhou/yum-cha/" },
      { title: "Shamian on foot", href: "/experiences/guangzhou/shamian/" },
      { title: "Pearl River evening", href: "/experiences/guangzhou/pearl-river/" },
    ],
  },
  {
    slug: "foshan",
    name: "Foshan",
    href: "/experiences/foshan/",
    items: [
      { title: "Lion dance", href: "/experiences/foshan/lion-dance/" },
      { title: "Ceramics studio", href: "/experiences/foshan/ceramics/" },
    ],
  },
  {
    slug: "shenzhen",
    name: "Shenzhen",
    href: "/experiences/shenzhen/",
    items: [
      { title: "Huaqiangbei", href: "/experiences/shenzhen/huaqiangbei/" },
      { title: "Design studios", href: "/experiences/shenzhen/design-district/" },
    ],
  },
  {
    slug: "macau",
    name: "Macau",
    href: "/experiences/macau/",
    items: [{ title: "Historic center", href: "/experiences/macau/historic-centre/" }],
  },
] as const;

export const cities = [
  {
    slug: "guangzhou",
    name: "Guangzhou",
    menu: "Morning tea, arcade streets, Shamian, and the river at dusk.",
    h1: "Days with a host in Guangzhou",
    lede: "Guangzhou is the home base. Morning tea, the arcade streets, Shamian, and an evening on the river are days we arrange with a host beside you. You pay restaurants and tickets at the venue, and the host's accompanying meal or ticket if the day needs it. The butler fee is the one on the price page.",
    meta: "A host beside you in Guangzhou for morning tea, the arcade streets, Shamian, and an evening on the river. The day rate starts at $300.",
    homeNote: "Home base for tea, arcade streets, Shamian, and the river.",
    homeSpan: "lg:col-span-5",
    ratio: "aspect-[4/5]",
    homeOrder: 2,
  },
  {
    slug: "foshan",
    name: "Foshan",
    menu: "Lion dance, an ancient kiln, and pottery studios.",
    h1: "A day in Foshan with a host",
    lede: "Foshan is the day most visitors miss. Lion dance, ceramics, and workshops sit a short ride from Guangzhou, and a host makes the studios bookable. This is the day that makes the trip feel specific.",
    meta: "A host beside you in Foshan for lion dance, ceramics, and workshops a short ride from Guangzhou. The day rate starts at $300.",
    homeNote: "The day most visitors miss.",
    homeSpan: "lg:col-span-7",
    ratio: "aspect-[4/5]",
    homeOrder: 1,
  },
  {
    slug: "shenzhen",
    name: "Shenzhen",
    menu: "Huaqiangbei, design studios, and the high-speed train.",
    h1: "A day in Shenzhen with a host",
    lede: "Shenzhen is a longer day. The high-speed train from Guangzhou is part of the plan, and the hours on the ground go to design, technology, and Huaqiangbei with a host who can ask for the right floor, the right shop, and a fair price.",
    meta: "A longer day in Shenzhen with a host: the high-speed train, Huaqiangbei, and the right shop. The day rate starts at $300.",
    homeNote: "A longer day, with the train in the plan.",
    homeSpan: "lg:col-span-6",
    ratio: "aspect-video",
    homeOrder: 3,
  },
  {
    slug: "macau",
    name: "Macau",
    menu: "One day between Portugal and China.",
    h1: "A day in Macau with a host",
    lede: "Macau is a longer day because of the border. The historic center, the Portuguese streets, and a meal are arranged with the crossing written into the schedule. The butler fee covers the host's time. You pay museums, tables, taxis, and the host's accompanying tickets.",
    meta: "A longer day in Macau with a host, with the border written into the schedule. The day rate starts at $300.",
    homeNote: "A longer day, with the border in the plan.",
    homeSpan: "lg:col-span-6",
    ratio: "aspect-video",
    homeOrder: 4,
  },
] as const;

export const frictions = [
  {
    id: "paying",
    index: "01",
    title: "Paying",
    body: "Cards, Alipay, deposits, and the payments that stall a day. We set them up before you land, and we stand with you when a screen is in Chinese.",
    href: "/guides/alipay-for-foreigners/",
    linkLabel: "Alipay guide",
  },
  {
    id: "booking",
    index: "02",
    title: "Booking",
    body: "Many of the best tables and tickets live inside mini-programs. We place the reservation with you, at the venue's price.",
    href: "/guides/mini-program-reservations/",
    linkLabel: "Booking guide",
  },
  {
    id: "language",
    index: "03",
    title: "Language",
    body: "Menus, drivers, shopkeepers, and the occasional form. The host translates as the day moves, and tells you when something is worth a yes.",
    href: "/guides/#practical",
    linkLabel: "Practical guides",
  },
  {
    id: "getting-around",
    index: "04",
    title: "Getting around",
    body: "Metro, taxis, a seven-seat car or an executive MPV, and the high-speed train. Transfers and airport pickup at Baiyun, Bao'an, or Macau airport can be arranged. You pay for the car.",
    href: "/guides/hong-kong-high-speed-rail/",
    linkLabel: "Trains and airport routes",
  },
] as const;

export const entryLinks = [
  {
    label: "Current entry rules",
    href: "/guides/china-visa/",
    note: "Thirty days visa-free, 240-hour transit, or a visa issued before you fly. Checked against the immigration administration in December 2026.",
  },
  {
    label: "China visa from Hong Kong",
    href: "/guides/china-visa-from-hong-kong/",
    note: "The same mainland rules, asked from a Hong Kong crossing. Hong Kong entry is a separate rule.",
  },
  {
    label: "Entering and leaving",
    href: "/guides/entering-china/",
    note: "Baiyun, Bao'an, the train from Hong Kong, and the Macau border.",
  },
] as const;

export const guideCategories = [
  {
    id: "food",
    name: "Food",
    blurb: "Guangdong food by city and meal: Canton, Shunde, Chaoshan, Shenzhen, Macau, and what travels home.",
    items: [
      { label: "Guangdong food", href: "/guides/guangdong-food/" },
      { label: "Eating in Canton", href: "/guides/guangzhou-food/" },
      { label: "Yum cha for first-timers", href: "/guides/yum-cha-guide/" },
      { label: "A Cantonese dinner", href: "/guides/cantonese-dinner/" },
      { label: "Eating in Shunde", href: "/guides/shunde-food/" },
      { label: "48 hours in Shunde", href: "/guides/shunde-food-weekend/" },
      { label: "Chaozhou tea and food", href: "/guides/chaozhou-tea-food/" },
      { label: "Chaozhou and Shantou for food", href: "/guides/chaozhou-shantou-food-itinerary/" },
      { label: "Guangdong food souvenirs", href: "/guides/guangdong-food-souvenirs/" },
      { label: "Double-skin milk in Shunde", href: "/guides/shunde-double-skin-milk/" },
      { label: "Shunde private kitchens", href: "/guides/shunde-private-kitchens/" },
      { label: "Eating in Macau", href: "/guides/macau-food/" },
      { label: "Eating in Shenzhen", href: "/guides/shenzhen-food/" },
      { label: "Chaozhou braised goose", href: "/guides/chaozhou-braised-goose/" },
      { label: "Dancong tea", href: "/guides/dancong-tea/" },
      { label: "Shantou beef hotpot", href: "/guides/shantou-beef-hotpot/" },
      { label: "Morning tea", href: "/experiences/guangzhou/yum-cha/" },
    ],
  },
  {
    id: "culture",
    name: "Culture",
    blurb: "Lion dance, ceramics, Xiangyunsha, Wing Chun, arcade streets, Huaqiangbei, OCT-LOFT, Dafen, and the diaspora towns.",
    items: [
      { label: "Lion dance", href: "/experiences/foshan/lion-dance/" },
      { label: "Ceramics studio", href: "/experiences/foshan/ceramics/" },
      { label: "Wing Chun in Foshan", href: "/guides/wing-chun-foshan/" },
      { label: "Arcade streets", href: "/guides/guangzhou-arcade-streets/" },
      { label: "Yongqing Fang", href: "/guides/yongqing-fang/" },
      { label: "Ancestral halls", href: "/guides/ancestral-halls/" },
      { label: "Huaqiangbei", href: "/guides/huaqiangbei/" },
      { label: "OCT-LOFT", href: "/guides/oct-loft/" },
      { label: "Dafen", href: "/guides/dafen-oil-painting-village/" },
      { label: "Kaiping watchtowers", href: "/guides/kaiping-diaolou/" },
      { label: "Cuiheng", href: "/guides/zhongshan-cuiheng/" },
    ],
  },
  {
    id: "historic-places",
    name: "Historic places",
    blurb: "Zumiao, Shamian, Nantou, Macau, and the gardens, forts, and old towns beyond the four cities a host works in.",
    items: [
      { label: "Zumiao", href: "/guides/zumiao/" },
      { label: "Liangyuan", href: "/guides/liangyuan-garden/" },
      { label: "Nanfeng Ancient Kiln", href: "/guides/nanfeng-kiln/" },
      { label: "Fengjian Water Town", href: "/guides/fengjian-water-town/" },
      { label: "Qinghui Garden", href: "/guides/qinghui-garden/" },
      { label: "Shamian Island", href: "/guides/shamian-island/" },
      { label: "Chen Clan Ancestral Hall", href: "/guides/chen-clan-academy/" },
      { label: "Beijing Road", href: "/guides/beijing-road/" },
      { label: "Temple of the Six Banyan Trees", href: "/guides/six-banyan-temple/" },
      { label: "Yuexiu Park and the Five Rams", href: "/guides/yuexiu-park-five-rams/" },
      { label: "Nanyue King Museum", href: "/guides/nanyue-king-museum/" },
      { label: "Nantou Ancient City", href: "/guides/nantou-ancient-city/" },
      { label: "Dapeng Fortress", href: "/guides/dapeng-fortress/" },
      { label: "Macau historic center", href: "/guides/macau-historic-centre/" },
      { label: "Taipa Old Town", href: "/guides/taipa-old-town/" },
      { label: "Coloane", href: "/guides/macau-coloane/" },
      { label: "Keyuan Garden", href: "/guides/dongguan-keyuan/" },
      { label: "Humen Fort", href: "/guides/dongguan-humen/" },
      { label: "Sunwen West Road, Zhongshan", href: "/guides/zhongshan-sunwen-west-road/" },
      { label: "Duan inkstones and the Song wall", href: "/guides/zhaoqing-inkstone-song-wall/" },
      { label: "Huizhou West Lake", href: "/guides/huizhou-west-lake/" },
      { label: "Seven Star Crags", href: "/guides/zhaoqing-seven-star-crags/" },
      { label: "Guangji Bridge", href: "/guides/chaozhou-guangji-bridge/" },
      { label: "Nanhua Temple", href: "/guides/nanhua-temple/" },
    ],
  },
  {
    id: "hiking",
    name: "Hiking",
    blurb: "City hills, mountains in the bay, a Hong Kong trail, and the ranges and gorges north of Guangzhou.",
    items: [
      { label: "Baiyun Mountain", href: "/guides/baiyun-mountain/" },
      { label: "Xiqiao Mountain", href: "/guides/xiqiao-mountain/" },
      { label: "Luofu Mountain", href: "/guides/luofu-mountain/" },
      { label: "Dinghu Mountain", href: "/guides/dinghu-mountain/" },
      { label: "MacLehose Trail", href: "/guides/maclehose-trail/" },
      { label: "Danxia Mountain", href: "/guides/danxia-mountain/" },
      { label: "Yingxi Peak Forest", href: "/guides/yingxi-peak-forest/" },
      { label: "Gulong Gorge", href: "/guides/qingyuan-gulong-gorge/" },
      { label: "Lianzhou underground river", href: "/guides/lianzhou-underground-river/" },
    ],
  },
  {
    id: "places",
    name: "Places",
    blurb: "City guides, the Greater Bay Area, and other Guangdong cities to read before you go.",
    items: [
      { label: "Guangzhou", href: "/places/guangzhou/" },
      { label: "Canton Tower and the new town", href: "/guides/canton-tower/" },
      { label: "Guangzhou Chimelong", href: "/guides/guangzhou-chimelong/" },
      { label: "Foshan", href: "/places/foshan/" },
      { label: "Shenzhen", href: "/places/shenzhen/" },
      { label: "Macau", href: "/places/macau/" },
      { label: "Greater Bay Area", href: "/guides/greater-bay/" },
      { label: "Zhuhai", href: "/guides/zhuhai/" },
      { label: "Dongguan", href: "/guides/dongguan/" },
      { label: "Jiangmen", href: "/guides/jiangmen/" },
      { label: "Huizhou", href: "/guides/huizhou/" },
      { label: "Zhaoqing", href: "/guides/zhaoqing/" },
      { label: "Zhongshan", href: "/guides/zhongshan/" },
      { label: "Chimelong Ocean Kingdom", href: "/guides/zhuhai-chimelong-ocean-kingdom/" },
      { label: "Xunliao Bay and Double Moon Bay", href: "/guides/huizhou-xunliao-bay/" },
      { label: "Chaozhou", href: "/guides/chaozhou/" },
      { label: "Shantou", href: "/guides/shantou/" },
      { label: "Qingyuan", href: "/guides/qingyuan/" },
      { label: "Shaoguan", href: "/guides/shaoguan/" },
      { label: "Shenzhen Bay", href: "/guides/shenzhen-bay/" },
    ],
  },
  {
    id: "hotels",
    name: "Hotels",
    blurb: "Districts in Guangzhou, Foshan, Shenzhen, and Macau, foreign check-in, the fair, and hotels for a family.",
    items: [
      { label: "Where to stay in Guangzhou", href: "/guides/where-to-stay-guangzhou/" },
      { label: "Where to stay in Foshan", href: "/guides/where-to-stay-foshan/" },
      { label: "Which city to stay in", href: "/guides/where-to-sleep/" },
      { label: "Foreign passports at check-in", href: "/guides/hotels-foreign-passport/" },
      { label: "Where to stay for the Canton Fair", href: "/guides/where-to-stay-canton-fair/" },
      { label: "Where to stay in Shenzhen", href: "/guides/where-to-stay-shenzhen/" },
      { label: "Where to stay in Macau", href: "/guides/where-to-stay-macau/" },
      { label: "Family hotels", href: "/guides/family-hotels/" },
      { label: "Smaller hotels in Guangzhou", href: "/guides/boutique-hotels-guangzhou/" },
    ],
  },
  {
    id: "itineraries",
    name: "Itineraries",
    blurb: "How the days fit together, including a weekend that starts in Hong Kong.",
    items: [
      { label: "Guangzhou in three days", href: "/guides/guangzhou-in-three-days/" },
      { label: "Macau in one day", href: "/guides/macau-in-one-day/" },
      { label: "Ten days in Guangzhou, Foshan, and Shenzhen", href: "/guides/ten-days-guangzhou-foshan-shenzhen/" },
      { label: "Foshan, often skipped", href: "/guides/foshan-overlooked/" },
      { label: "Weekends from Hong Kong", href: "/guides/weekends-from-hong-kong/" },
    ],
  },
  {
    id: "getting-around",
    name: "Getting around",
    blurb: "The train, the airport, and the crossings from Hong Kong into Guangzhou, Foshan, Shenzhen, and Macau.",
    items: [
      { label: "Trains around the bay", href: "/guides/trains-in-the-bay/" },
      { label: "Hong Kong by high-speed rail", href: "/guides/hong-kong-high-speed-rail/" },
      { label: "Hong Kong airport to Guangdong", href: "/guides/hong-kong-airport-to-guangdong/" },
      { label: "Hong Kong to Guangzhou", href: "/guides/hong-kong-to-guangzhou/" },
      { label: "Hong Kong to Shenzhen", href: "/guides/hong-kong-to-shenzhen/" },
      { label: "Hong Kong to Foshan", href: "/guides/hong-kong-to-foshan/" },
      { label: "Hong Kong to Macau", href: "/guides/hong-kong-to-macau/" },
    ],
  },
  {
    id: "practical",
    name: "Practical",
    blurb: "The border rules, paying, weather, and a working phone.",
    items: [
      { label: "Current entry rules", href: "/guides/china-visa/" },
      { label: "China visa from Hong Kong", href: "/guides/china-visa-from-hong-kong/" },
      { label: "Entering and leaving", href: "/guides/entering-china/" },
      { label: "Paying in China", href: "/guides/alipay-for-foreigners/" },
      { label: "Climate", href: "/guides/climate/" },
      { label: "Mini-program reservations", href: "/guides/mini-program-reservations/" },
      { label: "An eSIM for China", href: "/guides/china-esim/" },
      { label: "Is China safe?", href: "/guides/is-china-safe/" },
      { label: "The Canton Fair", href: "/guides/canton-fair/" },
      { label: "Do you need a butler?", href: "/guides/do-you-need-a-butler/" },
    ],
  },
] as const;

export function guideCategoryHref(category: (typeof guideCategories)[number]) {
  const items: readonly { href: string }[] = category.items;
  if (items.length === 1) {
    return items[0].href;
  }
  return `/guides/#${category.id}`;
}

export type GuideCategory = (typeof guideCategories)[number]["name"];

export const faqs = [
  {
    question: "What does the day rate include?",
    answer:
      "The host's time, for up to 10 hours: translation, reservations made with you, and the plan for moving through the city. You pay your own admission, meals, shopping, hotels, and transport. You also pay the host's accompanying costs for that day: a ticket, a train, or a border crossing needed to stay with you, and the host's meal if you eat together. We tell you those amounts when the day is confirmed. The host's own trip to the meeting point is not charged to you.",
  },
  {
    question: "How do I pay?",
    answer:
      "We confirm the fee on WhatsApp before you pay it. It is separate from anything you buy during the day. You can pay the butler fee by Alipay, WeChat, PayPal, or Payoneer. You pay shops, restaurants, tickets, and the host's accompanying costs directly.",
  },
  {
    question: "Which cities do you cover?",
    answer:
      "Guangzhou, Foshan, Shenzhen, and Macau. Shenzhen and Macau are longer days because of the train or the border. We do not work in Hong Kong.",
  },
  {
    question: "Can you arrange a car or an airport pickup?",
    answer:
      "Yes. We arrange a seven-seat car or an executive MPV for transfers in Guangzhou, Foshan, Shenzhen, and Macau, including pickup at Baiyun, Bao'an, or Macau airport. You pay for the car, separately from the butler fee. A host does not meet you in the Hong Kong arrivals hall.",
  },
  {
    question: "What if I only need help before I fly?",
    answer:
      "Remote support is $79 for one problem: payments, an eSIM, or a reservation, plus WhatsApp on the trip dates you book.",
  },
  {
    question: "How quickly do you reply?",
    answer:
      "We reply within 24 hours. A date is held only once both sides have confirmed it in the chat.",
  },
] as const;

export function usd(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

export function whatsappUrl(text: string = site.whatsappPrefill) {
  if (!site.whatsappE164) return "";
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(text)}`;
}

export function citiesForHome() {
  return [...cities].sort((a, b) => a.homeOrder - b.homeOrder);
}

export function servicePriceLabel(slug: string) {
  if (slug === "trip-design") return `From ${usd(site.prices.tripDesign.from)}`;
  if (slug === "day-butler") return `From ${usd(site.prices.dayButler.from)}`;
  return usd(site.prices.remote.amount);
}
