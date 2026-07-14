import { useState, useEffect, useCallback } from 'react';
import type { MenuItem, Category } from '../types/menu';
import { defaultMenuItems } from '../data/menuData';
import { defaultCategories } from '../data/categories';

const STORAGE_KEY_ITEMS = 'am_gallery_menu_items';
const STORAGE_KEY_CATEGORIES = 'am_gallery_menu_categories';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch {
    // If localStorage fails, return fallback
  }
  return fallback;
}

function saveToStorage<T>(key: string, data: T): void {
  // TODO: Replace with API call when backend (Supabase/Firebase) is connected
  // Example: await supabase.from('menu_items').upsert(data);
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    console.warn('Failed to save to localStorage');
  }
}

export function useMenuStore() {
  const [items, setItemsState] = useState<MenuItem[]>(() =>
    loadFromStorage(STORAGE_KEY_ITEMS, defaultMenuItems)
  );
  const [categories, setCategoriesState] = useState<Category[]>(() => {
    const loaded = loadFromStorage(STORAGE_KEY_CATEGORIES, defaultCategories);
    return loaded.map(c => ({
      ...c,
      isActive: c.isActive !== undefined ? c.isActive : true,
      image: c.image || '',
    }));
  });

  // Persist on change
  useEffect(() => { saveToStorage(STORAGE_KEY_ITEMS, items); }, [items]);
  useEffect(() => { saveToStorage(STORAGE_KEY_CATEGORIES, categories); }, [categories]);

  const setItems = useCallback((newItems: MenuItem[]) => {
    setItemsState(newItems);
  }, []);

  const setCategories = useCallback((newCats: Category[]) => {
    setCategoriesState(newCats);
  }, []);

  const addItem = useCallback((item: MenuItem) => {
    // TODO: Replace with API call: await supabase.from('menu_items').insert(item);
    setItemsState(prev => [...prev, item]);
  }, []);

  const updateItem = useCallback((id: string, updates: Partial<MenuItem>) => {
    // TODO: Replace with API call: await supabase.from('menu_items').update(updates).eq('id', id);
    setItemsState(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  }, []);

  const deleteItem = useCallback((id: string) => {
    // TODO: Replace with API call: await supabase.from('menu_items').delete().eq('id', id);
    setItemsState(prev => prev.filter(item => item.id !== id));
  }, []);

  const reorderItems = useCallback((reordered: MenuItem[]) => {
    setItemsState(reordered.map((item, i) => ({ ...item, order: i })));
  }, []);

  const reorderCategories = useCallback((reordered: Category[]) => {
    setCategoriesState(reordered.map((cat, i) => ({ ...cat, order: i })));
  }, []);

  const addCategory = useCallback((cat: Category) => {
    setCategoriesState(prev => [...prev, cat]);
  }, []);

  const updateCategory = useCallback((id: string, updates: Partial<Category>) => {
    setCategoriesState(prev => prev.map(cat => cat.id === id ? { ...cat, ...updates } : cat));
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setCategoriesState(prev => prev.filter(cat => cat.id !== id));
  }, []);

  const exportData = useCallback((): string => {
    return JSON.stringify({ items, categories }, null, 2);
  }, [items, categories]);

  const importData = useCallback((json: string): boolean => {
    try {
      const data = JSON.parse(json);
      if (data.items && Array.isArray(data.items)) {
        setItemsState(data.items);
      }
      if (data.categories && Array.isArray(data.categories)) {
        setCategoriesState(data.categories.map((c: any) => ({
          ...c,
          isActive: c.isActive !== undefined ? c.isActive : true,
          image: c.image || '',
        })));
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetToDefaults = useCallback(() => {
    setItemsState(defaultMenuItems);
    setCategoriesState(defaultCategories);
  }, []);

  return {
    items,
    categories,
    setItems,
    setCategories,
    addItem,
    updateItem,
    deleteItem,
    reorderItems,
    reorderCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    exportData,
    importData,
    resetToDefaults,
  };
}
