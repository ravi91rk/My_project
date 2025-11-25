import { useState } from "react";
import ClothGrid from "./ClothGrid";
import ClothDetails from "./ClothDetails";

export default function ClothPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div>
      {selectedProduct ? (
        <ClothDetails
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onSelectRelated={(p) => setSelectedProduct(p)}
        />
      ) : (
        <ClothGrid setSelectedProduct={setSelectedProduct} />
      )}
    </div>
  );
}
