interface MailService {
  api: string;
  url: string;
  blog: string;
  from: string;
  subject: string;
  template: string;
  channel: string;
}
export interface ShopDetails {
  id: number;
  country: string;
  shop_name: string;
  shop_title: string;
  shop_description: string;
  shop_seo: string;
  google_gtm: string;
  google_id: string;
  shop_home_title: string;
  shop_home_description: string;
  shop_about: string;
  shop_terms: string;
  cobry_merchant: string;
  email: string;
  phone: string;
  telegram: string;
  address: string;
  city: string;
  logo: string;
  currency: string;
  tax_rate: string;
  shipping_cost: string;
  created_at: Date;
  updated_at: Date;
  social_media: {
    fb: string | null;
    ig: string | null;
    tg: string | null;
    tw: string | null;
  };
  mail_service: MailService;
}
