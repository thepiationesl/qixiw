export interface CoupleProfile {
  id: number;
  name1: string;
  name2: string;
  anniversary_date: string;
  qixi_date: string;
  event_label: string;
  headline: string;
  subheadline: string;
  letter_title: string;
  letter_body: string;
  letter_signature: string;
  finale_title: string;
  finale_message: string;
  footer_text: string;
}

export interface Memory {
  id: number;
  sort_order: number;
  memory_date: string;
  title: string;
  description: string;
  icon: string;
}

export interface Photo {
  id: number;
  sort_order: number;
  image_url: string;
  caption: string;
}

export interface Wish {
  id: number;
  author: string;
  message: string;
  created_at: string;
}

export interface HeartCount {
  id: number | null;
  tap_count: number;
}
