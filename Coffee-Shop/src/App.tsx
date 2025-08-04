import { Route, Routes } from "react-router-dom"
import Store from "./pages/store/Store"
import Layout from "./components/layout/Layout"
import Product from "./pages/product/Product"
import Card from "./pages/card/Card"
import {ShoppingCardProvider } from "./context/ShoppingCardContext"

function App() {
  return (
    <ShoppingCardProvider>
      <Layout>

        <Routes>
          <Route path="/store" element={<Store />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/card" element={<Card />} />
        </Routes>

      </Layout>
    </ShoppingCardProvider>
  );
}
export default App
