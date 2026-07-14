import { useState } from 'react';
import AdminLogin from '../components/AdminLogin';
import AdminDashboard from '../components/AdminDashboard';
import type { MenuItem, Category } from '../types/menu';

interface AdminPageProps {
  items: MenuItem[];
  categories: Category[];
  addItem: (item: MenuItem) => void;
  updateItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteItem: (id: string) => void;
  reorderItems: (items: MenuItem[]) => void;
  addCategory: (cat: Category) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  reorderCategories: (categories: Category[]) => void;
  exportData: () => string;
  importData: (json: string) => boolean;
  resetToDefaults: () => void;
}

export default function AdminPage({
  items,
  categories,
  addItem,
  updateItem,
  deleteItem,
  reorderItems,
  addCategory,
  updateCategory,
  deleteCategory,
  reorderCategories,
  exportData,
  importData,
  resetToDefaults,
}: AdminPageProps) {
  const [authenticated, setAuthenticated] = useState(false);

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} />;
  }

  return (
    <AdminDashboard
      items={items}
      categories={categories}
      addItem={addItem}
      updateItem={updateItem}
      deleteItem={deleteItem}
      reorderItems={reorderItems}
      addCategory={addCategory}
      updateCategory={updateCategory}
      deleteCategory={deleteCategory}
      reorderCategories={reorderCategories}
      exportData={exportData}
      importData={importData}
      resetToDefaults={resetToDefaults}
      onLogout={() => setAuthenticated(false)}
    />
  );
}
