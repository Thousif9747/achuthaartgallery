/** Shared domain types — mirrors src/data/products.json exactly. */

export type CategorySlug =
  | "silver"
  | "german-silver"
  | "brass"
  | "thanjavur-painting"
  | "kerala-mural"
  | "pooja-idols"
  | "pooja-essentials"
  | "devotional-frames"
  | "gifts";

export type DeitySlug =
  | "lakshmi"
  | "venkateswara"
  | "ganesha"
  | "shiva"
  | "krishna"
  | "murugan"
  | "other";

export type SizeOption = {
  label: string;
  price: number;
};

export type ImageCrop = [top: number, right: number, bottom: number, left: number];

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  deity?: DeitySlug;
  price: number;
  mrp?: number;
  samplePrice?: boolean;
  material: string;
  sizes?: SizeOption[];
  dimensions?: string;
  weight?: string;
  images: string[];
  imageCrop?: ImageCrop;
  imageCrops?: ImageCrop[];
  shortDescription: string;
  description: string;
  tags: string[];
  featured?: boolean;
  bestSeller?: boolean;
  inStock: boolean;
  createdAt: string;
};

export type HeroSlide = {
  image: string;
  heading: string;
  subheading: string;
  link: string;
};

export type Testimonial = {
  name: string;
  text: string;
};

export type SiteSettings = {
  announcement: string;
  heroSlides: HeroSlide[];
  testimonials: Testimonial[];
};

/** Category metadata for navigation / cards / filters. */
export type CategoryMeta = {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
};

/** Shop-by-God metadata. */
export type DeityMeta = {
  slug: DeitySlug;
  name: string;
  symbol: string;
};

export type CartItem = {
  /** `${productId}__${selectedSize}` when a size exists, otherwise the productId */
  key: string;
  slug: string;
  name: string;
  image: string;
  /** `null` when the product has no size variants */
  size: string | null;
  price: number;
  quantity: number;
  maxQuantity: number;
};
