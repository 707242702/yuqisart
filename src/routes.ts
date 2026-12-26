export const SITE_URL = 'https://yuqisart.com';
export const ETSY_SHOP_URL = 'https://www.etsy.com/shop/Yuqio';

export const PAGE_PATHS: Record<string, string> = {
  HOME: '/',
  PORTRAITS: '/portraits',
  'WINDOW ART': '/window-art',
  COMMISSION: '/commission',
  'FOR BUSINESS': '/business',
  ABOUT: '/about',
};

export interface PageSeo {
  title: string;
  description: string;
  image: string;
}

export const PAGE_SEO: Record<string, PageSeo> = {
  HOME: {
    title: "Yuqi's Art | Custom Pet Portraits & 3D Window Art in Seattle",
    description:
      'Seattle studio creating expressive hand-drawn custom pet portraits and modern paper-cut inspired 3D-printed window suncatchers for homes and businesses.',
    image: '/images/about-studio.jpg',
  },
  PORTRAITS: {
    title: "Custom Pet Portraits | Yuqi's Art — Seattle Pet Illustrator",
    description:
      'Hand-drawn modern pet portraits from your favorite dog or cat photos. Expressive risograph-inspired style, direct studio quotes or instant checkout on Etsy.',
    image: '/images/commission/fruit-basket.jpg',
  },
  'WINDOW ART': {
    title: "3D-Printed Window Art & Pet Suncatchers | Yuqi's Art Seattle",
    description:
      'Featherlight, shatterproof modern paper-cut window art and custom pet memorial suncatchers crafted in Seattle. Made-to-order and ready-to-ship pieces.',
    image: '/images/window-art/material-poster.jpg',
  },
  COMMISSION: {
    title: "Commission Custom Artwork & Pet Portraits | Yuqi's Art",
    description:
      'Commission hand-drawn pet portraits, custom 3D-printed window art, or original editorial illustrations directly from Yuqi’s Seattle studio.',
    image: '/images/commission/fruit-basket.jpg',
  },
  'FOR BUSINESS': {
    title: "Custom Art & Window Displays for Businesses | Yuqi's Art Seattle",
    description:
      'Bespoke illustrations, pet portrait partnerships, and 3D-printed window displays for Seattle cafés, grooming studios, pet boutiques, and gift shops.',
    image: '/images/business/grooming-studio-mockup.png',
  },
  ABOUT: {
    title: "About Yuqi's Art | Seattle Illustrator & 3D Window Art Studio",
    description:
      'Meet Yuqi, a Seattle-based artist and designer blending expressive digital illustration with modern paper-cut inspired 3D-printed art.',
    image: '/images/about-studio.jpg',
  },
};

const PATH_PAGES = Object.fromEntries(
  Object.entries(PAGE_PATHS).map(([page, path]) => [path, page])
) as Record<string, string>;

export const getPageFromPath = (path: string) => PATH_PAGES[path.replace(/\/$/, '') || '/'] || 'HOME';


