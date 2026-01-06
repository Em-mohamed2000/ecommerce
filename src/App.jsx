import { BrowserRouter, Route, Routes } from "react-router-dom";
import ShopPage from "./pages/ShopPage";
import ProductPage from "./pages/ProductPage";

export default function App() {
  return (
    <div className="w-full h-dvh flex flex-col  justify-start lg:gap-0 overflow-auto bg-white">

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ShopPage />} />

          {/* Dynamic Route */}
          <Route path="/shop/product/:productId" element={<ProductPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
