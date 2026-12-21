export type BouquetCategory =
  | 'all'
  | 'under10'
  | '10to20'
  | '20to40'
  | 'over40'
  | 'wow'
  | 'combo';

export interface BouquetItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  tag: string;
  price: number;
  category: Exclude<BouquetCategory, 'all'>;
  categoryLabel: string;
  pastelBg: string;
  cardBg: string;
  accent: string;
  cutoutImage: string;
  editorialImage: string;
  heroSlide?: boolean;
  galleryFeatured?: boolean;
  badge?: string;
  description: string;
  composition: string[];
  careNote: string;
}

export interface WrapOption {
  id: 'signature' | 'ribbon' | 'hatbox';
  label: string;
  note: string;
  priceDelta: number;
}

export interface GiftAddon {
  id: string;
  label: string;
  note: string;
  price: number;
}

export interface BuilderStem {
  id: string;
  name: string;
  latin: string;
  price: number;
  stemsPerUnit: number;
  swatchBg: string;
  accent: string;
  moodWord: string;
  image: string;
}

export const ROOM_PREVIEW_IMAGE = '/images/room-preview.webp';

export const WRAP_OPTIONS: WrapOption[] = [
  {
    id: 'signature',
    label: 'Фирменное оформление Gracia',
    note: 'Матовая калька, атласная лента и аквабокс',
    priceDelta: 0,
  },
  {
    id: 'ribbon',
    label: 'Только атласная лента',
    note: 'Открытые стебли, шёлковый бант без бумаги',
    priceDelta: 0,
  },
  {
    id: 'hatbox',
    label: 'Перенести в шляпную коробку',
    note: 'Флористическая губка, удобно везти и ставить',
    priceDelta: 3500,
  },
];

export const GIFT_ADDONS: GiftAddon[] = [
  {
    id: 'toy',
    label: 'Мягкая игрушка',
    note: 'Плюшевый мишка из наличия в бутике',
    price: 4500,
  },
  {
    id: 'balloons',
    label: 'Сет шаров-сердец',
    note: '3 фольгированных шара в тон букета',
    price: 4000,
  },
  {
    id: 'bento',
    label: 'Бенто-торт',
    note: 'Свежий мини-торт с лентой и свечкой',
    price: 6500,
  },
];

export const CATEGORY_FILTERS: { id: BouquetCategory; label: string }[] = [
  { id: 'all', label: 'Весь прайс' },
  { id: 'under10', label: 'До 10 000 ₸' },
  { id: '10to20', label: '10–20 тыс.' },
  { id: '20to40', label: '20–40 тыс.' },
  { id: 'over40', label: 'От 40 тыс.' },
  { id: 'wow', label: 'WoW-корзины' },
  { id: 'combo', label: 'Комбо' },
];

export const BOUQUETS: BouquetItem[] = [
  // =========================================================================
  // 5 HERO FLAGSHIPS (Seamless 3D Arc + Scroll-Drop)
  // =========================================================================
  {
    id: 'estetika-ranunculus',
    index: '01',
    name: 'Коробочка «Эстетика»',
    subtitle: 'Ранункулюсы и садовые розы в шляпной коробке',
    tag: 'Флагман · От 40 тыс.',
    price: 80000,
    category: 'over40',
    categoryLabel: 'От 40 тыс.',
    pastelBg: '#EBD9DC',
    cardBg: '#F4EAEB',
    accent: '#9A5463',
    cutoutImage: '/images/hero-estetika-cutout.webp',
    editorialImage: '/images/hero-estetika.webp',
    heroSlide: true,
    galleryFeatured: true,
    badge: 'Премиум-хит',
    description:
      'Пышная коллекционная композиция с абрикосовыми и сливочными ранункулюсами в матовой шляпной коробке с фирменной атласной лентой Gracia.',
    composition: [
      'Премиальные ранункулюсы (крем, пудра, абрикос)',
      'Садовые пионовидные розы',
      'Матовая шляпная коробка Gracia с флористической губкой',
      'Фирменная атласная лента и открытка',
    ],
    careNote: 'Подливайте 50 мл прохладной воды в центр губки раз в 2 дня — стоит 7–10 дней.',
  },
  {
    id: 'pink-expression',
    index: '02',
    name: 'Pink Expression',
    subtitle: 'Бархатные пионовидные розы с шёлковым объёмом',
    tag: 'Хит Астаны · 20–40 тыс.',
    price: 27000,
    category: '20to40',
    categoryLabel: '20–40 тыс.',
    pastelBg: '#EFE4D7',
    cardBg: '#F6EFE6',
    accent: '#9C6854',
    cutoutImage: '/images/hero-pink-expression-cutout.webp',
    editorialImage: '/images/hero-pink-expression.webp',
    heroSlide: true,
    galleryFeatured: true,
    badge: 'Хит продаж',
    description:
      'Сортовые розы Pink Expression с раскрытым резным центром, смягчённые нежной эустомой и матовой кремовой упаковкой с лентами.',
    composition: [
      'Сортовые розы Pink Expression',
      'Кустовая роза и сливочная эустома',
      'Матовая полупрозрачная калька',
      'Фирменная лента Gracia и аквабокс',
    ],
    careNote: 'Обновите срез под углом 45° и поставьте в прохладную воду вдали от солнца.',
  },
  {
    id: '101-dutch-roses',
    index: '03',
    name: '101 голландская роза',
    subtitle: 'Монументальная классика в кремовом шёлке',
    tag: 'Гранд-жест · От 40 тыс.',
    price: 62990,
    category: 'over40',
    categoryLabel: 'От 40 тыс.',
    pastelBg: '#ECE6DF',
    cardBg: '#F4F0EB',
    accent: '#7A5B56',
    cutoutImage: '/images/hero-101-roses-cutout.webp',
    editorialImage: '/images/hero-101-roses.webp',
    heroSlide: true,
    galleryFeatured: true,
    badge: 'Гранд-букет',
    description:
      'Ровная плотная сфера из 101 отборной голландской розы со свежей поставки. Весомый жест для годовщины, предложения или особенного вечера.',
    composition: [
      '101 отборная голландская роза (оттенок по наличию и вкусу)',
      'Минималистичная плотная упаковка в тон бутонов',
      'Двойная атласная лента Gracia',
      'Подкормка Chrysal и фото-отчёт перед отправкой',
    ],
    careNote: 'Поставьте в высокую просторную вазу с холодной водой, меняйте воду каждые 2 дня.',
  },
  {
    id: '51-rose-basket',
    index: '04',
    name: '51 роза в корзине',
    subtitle: 'Плетёная WoW-корзина с пышной посадкой',
    tag: 'WoW-эффект · Корзина',
    price: 38000,
    category: 'wow',
    categoryLabel: 'WoW-корзины',
    pastelBg: '#F1DFD2',
    cardBg: '#F8EFE8',
    accent: '#9A6347',
    cutoutImage: '/images/hero-basket-51-cutout.webp',
    editorialImage: '/images/hero-basket-51.webp',
    heroSlide: true,
    galleryFeatured: true,
    badge: 'WoW',
    description:
      'Пышная плетёная корзина с 51 свежей розой и эвкалиптом. Не требует вазы — сразу становится центром стола или фотозоны.',
    composition: [
      '51 свежая роза в пастельно-розовой или сливочной гамме',
      'Плетёная корзина из натуральной лозы',
      'Влагоудерживающая основа и шёлковые ленты',
      'Открытка с подписью от руки',
    ],
    careNote: 'Поливайте основу прохладной водой понемногу каждые 2 дня.',
  },
  {
    id: 'combo-flowers-bento',
    index: '05',
    name: 'Цветы + бенто',
    subtitle: 'Фирменное комбо Gracia: букет и свежий бенто-торт',
    tag: 'Выгодное комбо · Акция',
    price: 17000,
    category: 'combo',
    categoryLabel: 'Комбо',
    pastelBg: '#E7D5DB',
    cardBg: '#F3E9EC',
    accent: '#8C4D62',
    cutoutImage: '/images/hero-combo-bento-cutout.webp',
    editorialImage: '/images/hero-combo-bento.webp',
    heroSlide: true,
    galleryFeatured: true,
    badge: 'Акция',
    description:
      'Главный хит нашего Instagram: готовый подарок «два в одном» — свежий нежный букет и аккуратный кремовый бенто-торт со свечкой и ложечкой.',
    composition: [
      'Нежный букет из кустовых роз и сезонных цветов',
      'Свежий бенто-торт в минималистичной коробке с лентой',
      'Свечка, мини-ложка и открытка в комплекте',
      'Фото-отчёт готового комбо до выезда курьера',
    ],
    careNote: 'Торт храните в холодильнике до вручения; букет поставьте в прохладную воду.',
  },

  // =========================================================================
  // FEATURED GALLERY + FULL 2GIS CATALOG (27 REAL POSITIONS)
  // =========================================================================
  {
    id: 'spray-roses-basket',
    index: '06',
    name: 'Кустовые розы в корзине',
    subtitle: 'Пышное облако из сотен бутонов в плетёной корзине',
    tag: 'WoW-эффект · Корзина',
    price: 75000,
    category: 'wow',
    categoryLabel: 'WoW-корзины',
    pastelBg: '#F0DDE2',
    cardBg: '#F7ECEF',
    accent: '#915064',
    cutoutImage: '/images/cat-basket-spray.webp',
    editorialImage: '/images/cat-basket-spray.webp',
    galleryFeatured: true,
    badge: 'WoW',
    description:
      'Огромная плетёная корзина, до краёв наполненная пышными кустовыми розами. Максимальный объём, мягкий аромат и вау-впечатление с первой секунды.',
    composition: [
      'Отборные многобутонные кустовые розы',
      'Большая плетёная корзина',
      'Флористическая губка и фирменные ленты Gracia',
    ],
    careNote: 'Не требует вазы — достаточно подливать воду в основу раз в два дня.',
  },
  {
    id: 'heart-of-roses',
    index: '07',
    name: 'Сердце из роз',
    subtitle: 'Коробка-сердце с эвкалиптом и лентой Gracia',
    tag: 'Хит Instagram · От 40 тыс.',
    price: 40000,
    category: 'over40',
    categoryLabel: 'От 40 тыс.',
    pastelBg: '#EBD3D8',
    cardBg: '#F5E7EA',
    accent: '#9C3B53',
    cutoutImage: '/images/cat-heart-roses.webp',
    editorialImage: '/images/cat-heart-roses.webp',
    galleryFeatured: true,
    badge: 'Хит Instagram',
    description:
      'Плотная посадка ярких роз в форме сердца, обрамлённая свежим эвкалиптом и перевязанная диагональной атласной лентой Gracia.',
    composition: [
      'Отборные розы плотной посадки',
      'Обрамление свежим эвкалиптом',
      'Подарочная коробка в форме сердца и фирменная лента',
    ],
    careNote: 'Увлажняйте губку по центру каждые 2 дня прохладной водой.',
  },
  {
    id: 'mandarin-xpression-25',
    index: '08',
    name: '25 роз Mandarin X-Pression',
    subtitle: 'Тёплый кораллово-персиковый сорт с густым бутоном',
    tag: 'Сортовые розы · 20–40 тыс.',
    price: 27000,
    category: '20to40',
    categoryLabel: '20–40 тыс.',
    pastelBg: '#F3DFD0',
    cardBg: '#F8EDE4',
    accent: '#B16044',
    cutoutImage: '/images/cat-mandarin.webp',
    editorialImage: '/images/cat-mandarin.webp',
    galleryFeatured: true,
    description:
      '25 живых роз Mandarin X-Pression с тёплым сиянием кораллового и абрикосового оттенков в мягкой матовой упаковке.',
    composition: [
      '25 сортовых роз Mandarin X-Pression',
      'Кремовая матовая калька',
      'Атласная лента цвета шампань',
    ],
    careNote: 'Подрежьте стебли перед вазой — сорт постепенно раскрывается в пионовидную чашу.',
  },
  {
    id: 'korean-style',
    index: '09',
    name: '«Корейский стиль»',
    subtitle: 'Воздушная пастельная асимметрия в нежной кальке',
    tag: 'Тренд · 10–20 тыс.',
    price: 17000,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#EEE5EB',
    cardBg: '#F5EFF3',
    accent: '#825F74',
    cutoutImage: '/images/cat-korean.webp',
    editorialImage: '/images/cat-korean.webp',
    galleryFeatured: true,
    description:
      'Лёгкий и деликатный букет с акцентом на воздух между бутонами, многослойной полупрозрачной корейской упаковкой и тонкими лентами.',
    composition: [
      'Пастельный микс: гортензия / эустома / нежные розы',
      'Многослойная полупрозрачная корейская калька',
      'Тонкие атласные ленты Gracia',
    ],
    careNote: 'Держите в чистой прохладной воде, вдали от отопительных приборов.',
  },
  {
    id: 'juliet-bouquet',
    index: '10',
    name: '«Джульетта»',
    subtitle: 'Абрикосовая нежность садовых роз и лизиантуса',
    tag: 'Авторский · 10–20 тыс.',
    price: 18000,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#F2E2D5',
    cardBg: '#F8EFE8',
    accent: '#A36A4E',
    cutoutImage: '/images/cat-juliet.webp',
    editorialImage: '/images/cat-juliet.webp',
    galleryFeatured: true,
    description:
      'Романтичный букет в тёплой персиково-кремовой гамме — мягкие линии, шёлковые лепестки и спокойная элегантность.',
    composition: [
      'Тёплые абрикосовые розы',
      'Сливочный лизиантус и зелень эвкалипта',
      'Матовая кремовая упаковка и лента',
    ],
    careNote: 'Обновляйте воду каждые 2 дня, букет радует свежестью 7–9 дней.',
  },

  // --- ДО 10 000 ₸ ---
  {
    id: 'chrysanthemums-5',
    index: '11',
    name: 'Хризантемы 5 веток',
    subtitle: 'Пышный аккуратный комплимент с рекордной стойкостью',
    tag: 'До 10 000 ₸',
    price: 9500,
    category: 'under10',
    categoryLabel: 'До 10 000 ₸',
    pastelBg: '#EFEAE4',
    cardBg: '#F6F3EE',
    accent: '#7D6A5E',
    cutoutImage: '/images/cat-chrysanthemum.webp',
    editorialImage: '/images/cat-chrysanthemum.webp',
    description:
      'Свежие многобутонные кустовые хризантемы в кремовой упаковке. Отличный знак внимания без повода, который стоит до двух недель.',
    composition: [
      '5 пышных веток кустовой хризантемы',
      'Матовая кремовая калька',
      'Атласная лента Gracia',
    ],
    careNote: 'Хризантемы стоят до 12–14 дней при регулярной смене воды.',
  },

  // --- 10–20 ТЫС. ---
  {
    id: 'spray-roses-base',
    index: '12',
    name: 'Кустовые розы',
    subtitle: 'Нежный монобукет с десятками мелких бутонов',
    tag: '10–20 тыс.',
    price: 12000,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#F0DFE4',
    cardBg: '#F7EEF0',
    accent: '#915868',
    cutoutImage: '/images/cat-basket-spray.webp',
    editorialImage: '/images/cat-basket-spray.webp',
    description:
      'Трогательный объёмный букет из кустовых роз — каждый стебель несёт сразу несколько раскрывающихся бутонов.',
    composition: [
      'Свежие кустовые розы в пастельных оттенках',
      'Фирменная матовая упаковка и атласная лента',
    ],
    careNote: 'Удаляйте нижние листья ниже уровня воды — бутоны раскроются полностью.',
  },
  {
    id: 'summer-mood',
    index: '13',
    name: '«Летнее настроение»',
    subtitle: 'Лёгкий светлый микс сезонных цветов',
    tag: '10–20 тыс.',
    price: 12500,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#F2E8DF',
    cardBg: '#F8F2EC',
    accent: '#946E58',
    cutoutImage: '/images/cat-korean.webp',
    editorialImage: '/images/cat-korean.webp',
    description:
      'Светлый воздушный букет с настроением ясного утра — универсальный подарок подруге, маме или коллеге.',
    composition: [
      'Сезонный пастельный микс: розы, эустома, хризантема',
      'Воздушная светлая упаковка и лента',
    ],
    careNote: 'Меняйте воду раз в 2 дня и держите в прохладной комнате.',
  },
  {
    id: 'french-roses',
    index: '14',
    name: 'Французские розы',
    subtitle: 'Вывернутые лепестки с эффектом пионов',
    tag: '10–20 тыс.',
    price: 13500,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#EEDCE1',
    cardBg: '#F6ECEF',
    accent: '#96566A',
    cutoutImage: '/images/cat-french-roses.webp',
    editorialImage: '/images/cat-french-roses.webp',
    description:
      'Знаменитая техника французской розы: вручную раскрытые лепестки создают двойной объём и кутюрную фактуру бутона.',
    composition: [
      'Французские розы с раскрытым вручную лепестком',
      'Жемчужно-кремовая упаковка и атласная лента Gracia',
    ],
    careNote: 'Обращайтесь бережно с раскрытыми лепестками, держите в прохладной воде.',
  },
  {
    id: '9-roses-100cm',
    index: '15',
    name: '9 роз 100 см',
    subtitle: 'Высокие метровые эквадорские розы на длинном стебле',
    tag: '10–20 тыс.',
    price: 13500,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#E7D8DA',
    cardBg: '#F3EAEB',
    accent: '#7D2F3D',
    cutoutImage: '/images/cat-tall-roses.webp',
    editorialImage: '/images/cat-tall-roses.webp',
    description:
      'Выразительная архитектурная вертикаль: 9 отборных метровых роз с крупным бархатным бутоном в строгой минималистичной подаче.',
    composition: [
      '9 эквадорских роз длиной 100 см',
      'Минималистичная упаковка и шампанская лента',
    ],
    careNote: 'Используйте высокую напольную или глубокую настольную вазу.',
  },
  {
    id: 'roses-bouquet-classic',
    index: '16',
    name: 'Букет из роз',
    subtitle: 'Чистая классика Gracia на каждый день',
    tag: '10–20 тыс.',
    price: 14000,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#EEDCE0',
    cardBg: '#F6ECEE',
    accent: '#945364',
    cutoutImage: '/images/hero-pink-expression.webp',
    editorialImage: '/images/hero-pink-expression.webp',
    description:
      'Безупречный классический букет из свежих роз — подберём нежный пудровый, сливочный или яркий оттенок из утренней поставки.',
    composition: [
      'Свежие розы из утренней поставки',
      'Матовая калька и атласная лента Gracia',
    ],
    careNote: 'Освежите срез перед вазой, наливайте прохладную воду на 2/3 стебля.',
  },
  {
    id: 'chrysanthemums-9',
    index: '17',
    name: 'Хризантемы 9 веток',
    subtitle: 'Большое пушистое облако, которое стоит до 2 недель',
    tag: '10–20 тыс.',
    price: 15500,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#EFEAE4',
    cardBg: '#F6F3EE',
    accent: '#7D6A5E',
    cutoutImage: '/images/cat-chrysanthemum.webp',
    editorialImage: '/images/cat-chrysanthemum.webp',
    description:
      'Объёмный монобукет из 9 отборных веток кустовой хризантемы — выглядит значительно дороже бюджета и радует рекордной стойкостью.',
    composition: [
      '9 пышных веток кустовой хризантемы',
      'Кремовая калька и шёлковая лента',
    ],
    careNote: 'До 14 дней свежести при смене воды раз в 2–3 дня.',
  },
  {
    id: 'summer-kiss',
    index: '18',
    name: '«Летний поцелуй»',
    subtitle: 'Тёплая персиково-розовая палитра с живым сиянием',
    tag: '10–20 тыс.',
    price: 16500,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#F3DFD3',
    cardBg: '#F8EFE9',
    accent: '#AB634A',
    cutoutImage: '/images/cat-mandarin.webp',
    editorialImage: '/images/cat-mandarin.webp',
    description:
      'Солнечный и тёплый авторский букет с мягким градиентом от кремового к персиково-розовому.',
    composition: [
      'Розы тёплых персиковых и розовых оттенков',
      'Сезонные акценты и эвкалипт',
      'Матовая упаковка и атласная лента',
    ],
    careNote: 'Ставьте в прохладную воду вдали от прямых солнечных лучей.',
  },
  {
    id: '25-roses-styled',
    index: '19',
    name: '25 роз в оформлении',
    subtitle: 'Выверенный баланс объёма, цены и эстетики',
    tag: 'Популярный · 10–20 тыс.',
    price: 17000,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#EEDCE0',
    cardBg: '#F6ECEE',
    accent: '#8E4E60',
    cutoutImage: '/images/cat-french-roses.webp',
    editorialImage: '/images/cat-french-roses.webp',
    badge: 'Выбор клиентов',
    description:
      '25 свежих роз в аккуратном фирменном оформлении Gracia — один из самых частых заказов на дни рождения и свидания в Астане.',
    composition: [
      '25 свежих роз (оттенок согласуем в WhatsApp)',
      'Фирменная матовая упаковка Gracia',
      'Атласная лента и открытка',
    ],
    careNote: 'Подрежьте стебли на 1–2 см наискосок и налейте прохладной воды.',
  },
  {
    id: '15-roses-hatbox',
    index: '20',
    name: '15 роз в коробке',
    subtitle: 'Шляпная коробка, для которой не нужна ваза',
    tag: 'В коробке · 10–20 тыс.',
    price: 17500,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#F0E5DF',
    cardBg: '#F7F0EC',
    accent: '#8D6659',
    cutoutImage: '/images/cat-box-15.webp',
    editorialImage: '/images/cat-box-15.webp',
    description:
      '15 отборных роз в матовой цилиндрической коробке с флористической губкой — идеально для вручения в ресторане, офисе или на мероприятии.',
    composition: [
      '15 свежих роз',
      'Матовая шляпная коробка Gracia',
      'Флористическая губка и фирменная лента',
    ],
    careNote: 'Просто добавляйте немного прохладной воды в центр раз в 2 дня.',
  },
  {
    id: 'chrysanthemums-11',
    index: '21',
    name: 'Хризантемы 11 веток',
    subtitle: 'Внушительная пышная охапка в светлом оформлении',
    tag: '10–20 тыс.',
    price: 18500,
    category: '10to20',
    categoryLabel: '10–20 тыс.',
    pastelBg: '#EFEAE4',
    cardBg: '#F6F3EE',
    accent: '#7D6A5E',
    cutoutImage: '/images/cat-chrysanthemum.webp',
    editorialImage: '/images/cat-chrysanthemum.webp',
    description:
      'Пышная охапка из 11 веток кустовой хризантемы — выглядит масштабно, нежно и держит свежесть неделями.',
    composition: [
      '11 крупных веток кустовой хризантемы',
      'Многослойная кремовая упаковка и лента',
    ],
    careNote: 'До 14 дней стойкости при регулярной смене воды.',
  },

  // --- 20–40 ТЫС. ---
  {
    id: 'spray-roses-11',
    index: '22',
    name: 'Кустовые розы 11 веток',
    subtitle: 'Пышный многобутонный букет с шёлковыми лентами',
    tag: '20–40 тыс.',
    price: 24000,
    category: '20to40',
    categoryLabel: '20–40 тыс.',
    pastelBg: '#F0DDE3',
    cardBg: '#F7ECEF',
    accent: '#915064',
    cutoutImage: '/images/cat-basket-spray.webp',
    editorialImage: '/images/cat-basket-spray.webp',
    description:
      '11 крупных веток кустовой розы, собранных в плотное нежное облако. Бутоны раскрываются постепенно, меняя букет каждый день.',
    composition: [
      '11 веток отборной кустовой розы',
      'Матовая калька и шёлковая лента Gracia',
    ],
    careNote: 'Держите в прохладной воде, обновляйте срез каждые 2 дня.',
  },
  {
    id: 'euro-mix-xl',
    index: '23',
    name: 'Евро микс XL',
    subtitle: 'Крупный авторский европейский сборный букет',
    tag: '20–40 тыс.',
    price: 29800,
    category: '20to40',
    categoryLabel: '20–40 тыс.',
    pastelBg: '#EFE5DF',
    cardBg: '#F6F0EC',
    accent: '#876356',
    cutoutImage: '/images/cat-box-15.webp',
    editorialImage: '/images/cat-box-15.webp',
    description:
      'Щедрый европейский микс увеличенного объёма: сочетание роз, сезонных цветов, фактурной зелени и спокойной пастельной палитры.',
    composition: [
      'Розы, эустома, диантусы / гортензия по свежести дня',
      'Эвкалипт и лёгкая зелень',
      'Фирменная упаковка и лента Gracia',
    ],
    careNote: 'Фото готового букета пришлём до отправки курьера.',
  },
  {
    id: 'euro-mix-l',
    index: '24',
    name: 'Евро микс L',
    subtitle: 'Сбалансированный сборный букет в авторской гамме',
    tag: '20–40 тыс.',
    price: 30000,
    category: '20to40',
    categoryLabel: '20–40 тыс.',
    pastelBg: '#EDE3EA',
    cardBg: '#F5EEF3',
    accent: '#7D5C72',
    cutoutImage: '/images/cat-korean.webp',
    editorialImage: '/images/cat-korean.webp',
    description:
      'Дизайнерская сборка из премиальных позиций утренней витрины с плотной пастельной фактурой и воздушным контуром.',
    composition: [
      'Авторский микс премиальных роз и сезонных цветов',
      'Фактурная зелень',
      'Многослойная матовая упаковка и атласная лента',
    ],
    careNote: 'Пришлём фото-отчёт ДО и ПОСЛЕ доставки.',
  },
  {
    id: 'morning-mood',
    index: '25',
    name: '«Утреннее настроение»',
    subtitle: 'Светлая объёмная композиция с абрикосовыми акцентами',
    tag: '20–40 тыс.',
    price: 32000,
    category: '20to40',
    categoryLabel: '20–40 тыс.',
    pastelBg: '#F2E3D7',
    cardBg: '#F8F0E8',
    accent: '#9C684D',
    cutoutImage: '/images/cat-juliet.webp',
    editorialImage: '/images/cat-juliet.webp',
    description:
      'Большой, светлый, дышащий букет с тёплыми персиковыми и сливочными бутонами — создаёт ощущение праздника с самого утра.',
    composition: [
      'Садовые и кустовые розы в персиково-кремовой гамме',
      'Сливочный лизиантус и эвкалипт',
      'Премиальная матовая упаковка и лента Gracia',
    ],
    careNote: 'Сохраняет свежесть 7–9 дней в прохладной воде.',
  },
  {
    id: '51-roses-classic',
    index: '26',
    name: '51 роза',
    subtitle: 'Пышная классическая охапка из 51 свежей розы',
    tag: 'Классика · 20–40 тыс.',
    price: 32600,
    category: '20to40',
    categoryLabel: '20–40 тыс.',
    pastelBg: '#ECE5DF',
    cardBg: '#F4F0EB',
    accent: '#7E5A58',
    cutoutImage: '/images/hero-101-roses.webp',
    editorialImage: '/images/hero-101-roses.webp',
    badge: 'Классика',
    description:
      'Беспроигрышный знак серьёзных чувств: 51 свежая роза ровной сферической сборки с аккуратной кремовой упаковкой и атласной лентой.',
    composition: [
      '51 отборная свежая роза',
      'Плотная матовая упаковка и атласная лента Gracia',
      'Подкормка для цветов и открытка',
    ],
    careNote: 'Поставьте в широкую вазу с большим объёмом холодной воды.',
  },

  // --- КОМБО ---
  {
    id: 'combo-spray-vase',
    index: '27',
    name: 'Кустовые розы + ваза',
    subtitle: 'Готовый интерьерный сет в рифлёной стеклянной вазе',
    tag: 'Выгодное комбо',
    price: 13500,
    category: 'combo',
    categoryLabel: 'Комбо',
    pastelBg: '#ECE8E2',
    cardBg: '#F5F2EE',
    accent: '#6F6158',
    cutoutImage: '/images/cat-vase-combo.webp',
    editorialImage: '/images/cat-vase-combo.webp',
    badge: 'Комбо',
    description:
      'Изящные кустовые розы уже собранные в стильную стеклянную вазу — получателю не нужно искать посуду, а ваза остаётся на память.',
    composition: [
      'Свежие кустовые розы',
      'Стеклянная интерьерная ваза (входит в стоимость)',
      'Открытка и фото-отчёт перед доставкой',
    ],
    careNote: 'Просто освежайте воду в вазе раз в два дня.',
  },
];

export const HERO_BOUQUETS = BOUQUETS.filter((b) => b.heroSlide);
export const GALLERY_BOUQUETS = BOUQUETS.filter((b) => b.galleryFeatured);

export const STORY_BEATS = [
  {
    num: '01',
    title: 'Фото-отчёт ДО и ПОСЛЕ',
    short: 'ЧЕСТНОСТЬ НА 100%',
    body: 'Перед отправкой присылаем живое фото именно вашего букета в WhatsApp, а после вручения подтверждаем доставку — без сюрпризов и подмен.',
    icon: 'camera' as const,
  },
  {
    num: '02',
    title: 'Рейтинг 4.8 в 2ГИС',
    short: '792 ОЦЕНКИ В АСТАНЕ',
    body: 'Около 640 честных отзывов, ~470 живых фотографий наших букетов в 2ГИС и 12,6 тыс. подписчиков в @gracia_flowers.kz.',
    icon: 'award' as const,
  },
  {
    num: '03',
    title: 'Комбо, бенто и игрушки',
    short: 'ГОТОВЫЙ ПОДАРОК СРАЗУ',
    body: 'К любому букету добавим свежий бенто-торт, мягкую игрушку, шары или стильную вазу — собираем полноценный подарок за один заказ.',
    icon: 'gift' as const,
  },
  {
    num: '04',
    title: 'Каждый день до 00:00',
    short: 'ЖУМАБАЕВА, 18 · АСТАНА',
    body: 'Работаем ежедневно с 10:00 до полуночи: быстрая доставка по всей Астане и самовывоз из бутика с удобным входом и пандусом.',
    icon: 'clock' as const,
  },
];

export const BUILDER_STEMS: BuilderStem[] = [
  {
    id: 'garden-rose',
    name: 'Роза Pink Expression',
    latin: 'Rosa hybrida',
    price: 7500,
    stemsPerUnit: 5,
    swatchBg: '#EBD5DA',
    accent: '#8F4D5D',
    moodWord: 'бархатная пудра',
    image: '/images/stem-garden-rose-cutout.webp',
  },
  {
    id: 'ranunculus',
    name: 'Ранункулюс Ханой',
    latin: 'Ranunculus asiaticus',
    price: 8500,
    stemsPerUnit: 5,
    swatchBg: '#F1DFD0',
    accent: '#9C6245',
    moodWord: 'абрикосовый шёлк',
    image: '/images/stem-ranunculus-cutout.webp',
  },
  {
    id: 'hydrangea',
    name: 'Пудровая гортензия',
    latin: 'Hydrangea macrophylla',
    price: 7000,
    stemsPerUnit: 2,
    swatchBg: '#E7DCE6',
    accent: '#6F546E',
    moodWord: 'облачный объём',
    image: '/images/stem-hydrangea-cutout.webp',
  },
  {
    id: 'spray-rose',
    name: 'Кустовая роза',
    latin: 'Rosa multiflora',
    price: 6500,
    stemsPerUnit: 5,
    swatchBg: '#EFE1E3',
    accent: '#8A505F',
    moodWord: 'россыпь бутонов',
    image: '/images/stem-spray-rose-cutout.webp',
  },
];

export function formatKZT(amount: number): string {
  return `${Math.round(amount).toLocaleString('ru-RU')} ₸`;
}
