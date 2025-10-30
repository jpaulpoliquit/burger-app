import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./lib/theme-context";
import { Home } from "./pages/Home";
import { ProductDetail } from "./pages/ProductDetail";
import { Customize } from "./pages/Customize";
import { Payment } from "./pages/Payment";
import { Profile } from "./pages/Profile";
import { Support } from "./pages/Support";
import { Favorites } from "./pages/Favorites";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/customize/:id" element={<Customize />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/support" element={<Support />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
