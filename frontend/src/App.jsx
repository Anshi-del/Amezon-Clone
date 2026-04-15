import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmPage from "./pages/OrderConfirmPage";
import { useCart } from "./hooks/useCart";

function App() {
  const cart = useCart();

  return (
    <div className="app-shell">
      <Navbar cartCount={cart.itemCount} />
      <main className="page-shell">
        <Routes>
          <Route
            path="/"
            element={<HomePage onAddToCart={cart.addToCart} />}
          />
          <Route
            path="/products/:id"
            element={<ProductDetailPage onAddToCart={cart.addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart.cart}
                onQuantityChange={cart.updateQuantity}
                onRemove={cart.removeFromCart}
              />
            }
          />
          <Route
            path="/checkout"
            element={<CheckoutPage cart={cart.cart} refreshCart={cart.refreshCart} />}
          />
          <Route path="/order-confirmation/:orderNumber" element={<OrderConfirmPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
