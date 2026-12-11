import { useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SavedPropertiesDrawer } from './components/SavedPropertiesDrawer';
import { ScrollToTop } from './components/ScrollToTop';
import { WhatsAppButton } from './components/WhatsAppButton';
import { PROPERTIES } from './data/properties';
import { useFavorites } from './hooks/useFavorites';
import { About } from './pages/About';
import { BuyProperties } from './pages/BuyProperties';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { PropertyDetails } from './pages/PropertyDetails';
import { RentProperties } from './pages/RentProperties';
import { SellProperty } from './pages/SellProperty';

function AnimatedRoutes({
  isFavorite,
  onToggleFavorite,
}: {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={<Home isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />}
        />
        <Route
          path="/buy"
          element={
            <BuyProperties isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />
          }
        />
        <Route
          path="/rent"
          element={
            <RentProperties isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />
          }
        />
        <Route
          path="/property/:slug"
          element={
            <PropertyDetails isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />
          }
        />
        <Route path="/sell" element={<SellProperty />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="*"
          element={<Home isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />}
        />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  const { favoriteIds, favoritesCount, toggleFavorite, isFavorite, clearFavorites } =
    useFavorites();
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  const savedProperties = useMemo(
    () => PROPERTIES.filter((p) => favoriteIds.includes(p.id)),
    [favoriteIds]
  );

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-ivory text-navy">
        <Navbar
          favoritesCount={favoritesCount}
          onOpenSavedModal={() => setSavedDrawerOpen(true)}
        />

        <main className="flex-1">
          <AnimatedRoutes isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />
        </main>

        <Footer />

        <WhatsAppButton
          variant="floating"
          message="Hello EstateOne, I am exploring properties in Indore and would like to speak with an advisor."
        />

        <SavedPropertiesDrawer
          open={savedDrawerOpen}
          onClose={() => setSavedDrawerOpen(false)}
          properties={savedProperties}
          onRemove={toggleFavorite}
          onClearAll={clearFavorites}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
