export interface MenuItem {
  id: string;
  english: string;
  arabic: string;
  price: number;
  category: string;
  options: string[];
  flavors?: string[];
  description_en: string;
  description_ar: string;
  image?: string;
  popular: boolean;
  recommended: boolean;
  available: boolean;
  order: number;
}

export interface Category {
  id: string;
  english: string;
  arabic: string;
  order: number;
  image?: string;
  isActive: boolean;
}

export type LangMode = 'both' | 'en' | 'ar';

export interface MenuStore {
  items: MenuItem[];
  categories: Category[];
  setItems: (items: MenuItem[]) => void;
  setCategories: (categories: Category[]) => void;
  addItem: (item: MenuItem) => void;
  updateItem: (id: string, item: Partial<MenuItem>) => void;
  deleteItem: (id: string) => void;
  reorderItems: (items: MenuItem[]) => void;
  reorderCategories: (categories: Category[]) => void;
  addCategory: (category: Category) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  exportData: () => string;
  importData: (json: string) => boolean;
}
