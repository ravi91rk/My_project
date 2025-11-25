import './App.css'
import { useState } from "react";
import Header from './components/Header'
import Footer from './components/Footer'
import Main from './components/Main'
import ProductGrid from "./components/ProductGrid";
import ClothGrid from './components/ClothComponet';   

function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [resetMainKey, setResetMainKey] = useState(0); // key to force reset

  const handleTabChange = (tab) => {
    setActiveTab(tab);

    if (tab === "Home") {
      setResetMainKey(prev => prev + 1); // increment key to reset Main
    }
  };

  return (
    <>
      <Header activeTab={activeTab} onTabChange={handleTabChange} />

      {activeTab === "Home" && <Main key={resetMainKey} />}
      {activeTab === "Clothes" && (
          <ClothGrid setSelectedProduct={setSelectedProduct} />
      )}
       {/* ⭐ Load ProductGrid only if Jewelry is selected */}
        {activeTab === "Jewelry" && (
          <ProductGrid setSelectedProduct={setSelectedProduct} />
        )}

      <Footer />
    </>
  )
}

export default App
