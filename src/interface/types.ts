// User types
export type UserRole = 'admin' | 'staff';

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  first_name: string;
  last_name: string;
}

// ProduceItem types
export type ProduceCategory = 'vegetable' | 'fish_fingerlings' | 'chicken' | 'eggs' | 'goats';
export type ProduceUnit = 'kg' | 'g' | 'tray';
export type StockStatus = 'in_stock' | 'harvest_soon' | 'out_of_stock';

export interface ProduceItem {
  id: number;
  name: string;
  category: ProduceCategory;
  unit: ProduceUnit;
  price: number;
  stock_status: StockStatus;
  description: string;
  image: string | null;
  updated_at: string;
}

// Project types
export type ProjectStatus = 'awaiting_funding' | 'running' | 'completed';

export interface Project {
  id: number;
  title: string;
  slug: string;
  status: ProjectStatus;
  department: string;
  summary: string;
  objective: string;
  funding_needed_kes: number | null;
  funding_progress_notes: string;
  cover_image: string | null;
  percentage_funded: number;
  created_at: string;
  updated_at: string;
}

// ProduceOrder types
export type OrderStatus = 'new' | 'confirmed' | 'delivered' | 'cancelled';

export interface ProduceOrder {
  id?: number;
  produce_item_id?: number;
  buyer_name: string;
  buyer_email: string;
  buyer_phone: string;
  quantity: number;
  produce_image?: string;
  delivery_notes: string;
  status: OrderStatus;
  created_at?: string;
  updated_at?: string;
}

// ContactInquiry types
export type InquiryType = 'Partnership' | 'bulk_order' | 'general_inquiry' | 'training_request';

export interface ContactInquiry {
  id: number;
  sender_name: string;
  sender_contact: string;
  organization: string | null;
  inquiry_type: InquiryType;
  project_id: number | null;
  message: string;
  project_cover_image: string | null;
  is_resolved: boolean;
  created_at: string;
}

// AboutUs types
export interface AboutUs {
  id?: number;
  history: string;
  slug: string;
  mission: string;
  vision: string;
  coreValues: string[];
  revenueSources: string[];
  reinvestmentAreas: string[];
  created_at?: string;
  updated_at?: string;
}

// Department types
export interface Department {
  id: number;
  name: string;
  slug: string;
  description: string;
  keyActivities: string[];
  created_at: string;
  updated_at: string;
}

// TeamMember types
export interface TeamMember {
  id: number;
  name: string;
  slug: string;
  role: string;
  department_id: number;
  bio: string;
  profile_image_url: string;
  created_at: string;
  updated_at: string;
}

// ContactUs types
export interface ContactUs {
  id: number;
  address: string;
  phone_number: string;
  email: string;
  facebook_url: string;
  instagram_url: string;
  linkedin_url: string;
}
