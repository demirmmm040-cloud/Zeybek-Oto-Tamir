export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface WhyUsPillar {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  rating: number;
  platform: 'Google' | 'Yandex';
  text: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  orientation: 'landscape' | 'portrait';
  objectPosition?: string;
}

export const BRAND_INFO = {
  brandName: 'ZEYBEK OTOMOTİV',
  legalName: 'Zeybek Oto Tamir ve Bakım Servisi',
  coreMessage: 'Aracınızı yalnızca tamir etmiyoruz, kendi aracımız gibi sahipleniyoruz.',
  phoneDisplay: '0537 215 03 86',
  phoneHref: 'tel:+905372150386',
  address: 'Altınova, Kebir Sk. No:7, 16250 Osmangazi/Bursa',
  openingTime: '08:30',
  foundingYear: '2011',
  masterName: 'Harun Zeybek (Harun Usta)',
  googleRating: '4.8',
  googleReviewCount: 130,
  yandexRating: '4.8',
  yandexReviewCount: 13,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Zeybek+Oto+Tamir+ve+Bak%C4%B1m+Servisi+Bursa',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Zeybek%20Oto%20Tamir%20ve%20Bak%C4%B1m%20Servisi%20Alt%C4%B1nova%20Kebir%20Sk%20No%3A7%20Osmangazi%20Bursa&t=&z=16&ie=UTF8&iwloc=&output=embed',
  whatsappBaseUrl: 'https://wa.me/905372150386',
  whatsappDefaultMessage:
    "Merhaba, Zeybek Otomotiv'den araç bakım ve onarım hizmetleri hakkında bilgi almak istiyorum.",
  googleProfileUrl:
    'https://www.google.com/maps/search/?api=1&query=Zeybek+Oto+Tamir+ve+Bak%C4%B1m+Servisi+Bursa',
  yandexProfileUrl:
    'https://yandex.com.tr/harita/?text=Zeybek%20Oto%20Tamir%20ve%20Bak%C4%B1m%20Servisi%20Osmangazi%20Bursa',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || BRAND_INFO.whatsappDefaultMessage;
  return `${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Ana Sayfa', href: '#ana-sayfa' },
  { label: 'Hizmetlerimiz', href: '#hizmetlerimiz' },
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Müşteri Yorumları', href: '#yorumlar' },
  { label: 'İletişim', href: '#iletisim' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'arac-bakim',
    number: '01',
    title: 'Araç Bakım Hizmetleri',
    description:
      'Aracınızın bakım ihtiyaçlarına yönelik özenli kontrol ve profesyonel servis hizmetleri sunuyoruz.',
    image: '/assets/aistudio/unnamed__38__04aba1b5.webp',
    imageAlt: 'Zeybek Otomotiv servis alanında bakıma alınmış otomobil',
    imagePosition: 'object-center',
  },
  {
    id: 'mekanik-onarim',
    number: '02',
    title: 'Mekanik Onarım',
    description:
      'Araçlarda meydana gelen mekanik sorunların doğru tespiti ve kalıcı onarımı için titiz işçilik.',
    image: '/assets/aistudio/unnamed__35__54b3b588.webp',
    imageAlt: 'Mekanik onarım sürecinde motor zincir ve parça montajı',
    imagePosition: 'object-center',
  },
  {
    id: 'ariza-tespit',
    number: '03',
    title: 'Arıza Tespit ve Teşhis',
    description:
      'Araç sorunlarını doğru analiz ederek gereksiz işlem yapmadan çözüm odaklı yaklaşım sağlıyoruz.',
    image: '/assets/aistudio/unnamed__41__687002ab.webp',
    imageAlt: 'Motor bölmesinde arıza tespit ve basınç kontrol işlemi',
    imagePosition: 'object-center',
  },
  {
    id: 'periyodik-bakim',
    number: '04',
    title: 'Periyodik Bakım',
    description:
      'Aracınızın düzenli bakım ihtiyaçları için zamanında, şeffaf ve eksiksiz servis desteği.',
    image: '/assets/aistudio/unnamed__44__27234320.webp',
    imageAlt: 'Periyodik bakım için serviste kaputu açık bekleyen araç',
    imagePosition: 'object-center',
  },
  {
    id: 'oto-yikama',
    number: '05',
    title: 'Oto Yıkama',
    description:
      'Aracınızın temizliği ve görünümü için özenli oto yıkama ve bakım desteği.',
    image: '/assets/aistudio/unnamed__34__54e53697.webp',
    imageAlt: 'Oto yıkama alanında temizlenmiş araç',
    imagePosition: 'object-center',
  },
];

export const WHY_US_PILLARS: WhyUsPillar[] = [
  {
    number: '01',
    title: 'Yılların Tecrübesi',
    description: '2011 yılından bu yana farklı marka ve modellerde edinilmiş köklü saha deneyimi.',
  },
  {
    number: '02',
    title: 'Güvenilir Esnaflık',
    description: 'Sözünün arkasında duran, samimi ve uzun yıllara dayanan müşteri ilişkileri.',
  },
  {
    number: '03',
    title: 'Tecrübeli Ustalar',
    description: 'İşini seven, sorunun kaynağına odaklanan deneyimli usta kadrosu.',
  },
  {
    number: '04',
    title: 'Dürüst ve Şeffaf Yaklaşım',
    description: 'Yapılacak işlemleri açıkça anlatan, yalnızca gereken müdahaleyi öneren anlayış.',
  },
  {
    number: '05',
    title: 'Müşteri Memnuniyeti',
    description: 'Her aracı kendi aracımız gibi sahiplenerek gönül rahatlığıyla teslim etme özeni.',
  },
  {
    number: '06',
    title: 'Çözüm Odaklı Hizmet',
    description: 'Zorlu ve çözülememiş arızalarda dahi sabırlı teşhis ve doğru müdahale.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'samet-sagri',
    author: 'Samet Sağrı',
    rating: 5,
    platform: 'Google',
    text: '25 yıldır müşterisiyiz. Almadığımız hizmet kalmadı. Bursa Oto Tamirinde tektir Harun Zeybek - Zeybek Oto.',
  },
  {
    id: 'recep-aydin',
    author: 'Recep Aydın',
    rating: 5,
    platform: 'Google',
    text: 'Yıllardır gittiğim servis. İşinin arkasında, meslek erbabı, güler yüzlü personeli ve uygun fiyat performansıyla aradığınız her şey.',
  },
  {
    id: 'mert-demir',
    author: 'Mert Demir',
    rating: 5,
    platform: 'Google',
    text: 'Arızası çözülemeyen aracımı Harun Ustam çözdü. Kendisi hem esnaf hem işinin ehli.',
  },
  {
    id: 'sefik-cicek',
    author: 'Şefik Çiçek',
    rating: 5,
    platform: 'Google',
    text: 'İlk defa gitmeme rağmen ilgi alakaları mükemmel. Tamamen iş çözme odaklı bir işletme.',
  },
  {
    id: 'serdar-yildiz',
    author: 'Serdar Yıldız',
    rating: 5,
    platform: 'Google',
    text: 'Harun Usta işinin ehli, temiz birisi. Aracınızla ilgili olabilecek ve yapılabilecekleri size anlatıyor.',
  },
  {
    id: 'yilmaz-dilmec',
    author: 'Yılmaz Dilmec',
    rating: 5,
    platform: 'Yandex',
    text: 'Dürüst ve güvenilir bir firma, tavsiye ederim.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'atolye-ekip-ziyaret',
    title: 'Zeybek Otomotiv Atölye Ortamı',
    category: 'Servis Alanı',
    image: '/assets/aistudio/unnamed__32__d9403731.webp',
    imageAlt: 'Zeybek Otomotiv servis duvar tabelası önünde ustalar ve misafirler',
    orientation: 'landscape',
    objectPosition: 'object-top',
  },
  {
    id: 'zeybek-tabela',
    title: 'Zeybek Otomotiv Kurumsal Kimliği',
    category: 'Atölyemiz',
    image: '/assets/aistudio/unnamed__42__5bcbb108.webp',
    imageAlt: 'Zeybek Otomotiv siyah ve altın sarısı atölye duvar tabelası',
    orientation: 'landscape',
    objectPosition: 'object-center',
  },
  {
    id: 'kirmizi-arac-servis',
    title: 'Özenli Bakım ve Teslimat',
    category: 'Araç Bakım',
    image: '/assets/aistudio/unnamed__39__2f2430c8.webp',
    imageAlt: 'Zeybek Otomotiv servisinde bakım sonrası kırmızı spor otomobil',
    orientation: 'portrait',
    objectPosition: 'object-center',
  },
  {
    id: 'motor-ustalik',
    title: 'Detaylı Mekanik İnceleme',
    category: 'Mekanik Onarım',
    image: '/assets/aistudio/unnamed__47__8f44cb3b.webp',
    imageAlt: 'Açık motor üst kapağı ve mekanik parça kontrolü',
    orientation: 'portrait',
    objectPosition: 'object-center',
  },
  {
    id: 'dis-cephe-giris',
    title: 'Altınova Servis Girişimiz',
    category: 'İşletmemiz',
    image: '/assets/aistudio/unnamed__43__1286ff9c.webp',
    imageAlt: 'Zeybek Otomotiv Altınova servis girişi ve ekibimiz',
    orientation: 'portrait',
    objectPosition: 'object-top',
  },
  {
    id: 'musteri-bekleme-alani',
    title: 'Müşteri Karşılama ve Ofis',
    category: 'Misafirperverlik',
    image: '/assets/aistudio/unnamed__36__126a9ba1.webp',
    imageAlt: 'Zeybek Otomotiv temiz ve düzenli müşteri bekleme ofisi',
    orientation: 'portrait',
    objectPosition: 'object-center',
  },
];
