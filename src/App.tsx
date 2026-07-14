import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WelcomeScreen from './components/WelcomeScreen';
import MenuPage from './pages/MenuPage';
import AdminPage from './pages/AdminPage';
import { useMenuStore } from './hooks/useMenuStore';

function CustomerMenu() {
  const [showWelcome, setShowWelcome] = useState(true);
  const store = useMenuStore();

  return (
    <>
      <WelcomeScreen visible={showWelcome} onEnter={() => setShowWelcome(false)} />
      {!showWelcome && (
        <MenuPage items={store.items} categories={store.categories} />
      )}
    </>
  );
}

function AdminRoute() {
  const store = useMenuStore();
  return (
    <AdminPage
      items={store.items}
      categories={store.categories}
      addItem={store.addItem}
      updateItem={store.updateItem}
      deleteItem={store.deleteItem}
      reorderItems={store.reorderItems}
      addCategory={store.addCategory}
      updateCategory={store.updateCategory}
      deleteCategory={store.deleteCategory}
      reorderCategories={store.reorderCategories}
      exportData={store.exportData}
      importData={store.importData}
      resetToDefaults={store.resetToDefaults}
    />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomerMenu />} />
        <Route path="/admin" element={<AdminRoute />} />
      </Routes>
    </BrowserRouter>
  );
}
