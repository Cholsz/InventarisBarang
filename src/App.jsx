
import { useState } from "react";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import StockIn from "./pages/StockIn";
import StockOut from "./pages/StockOut";
import Reports from "./pages/Reports";
import Login from "./pages/Login.jsx";

const initialProducts = [
  {
    id: 1,
    name: "Mineral Water",
    category: "Beverage",
    stock: 120,
    minimum: 30,
    unit: "pcs",
    price: 4000,
  },
  {
    id: 2,
    name: "Instant Noodles",
    category: "Food",
    stock: 85,
    minimum: 25,
    unit: "pcs",
    price: 3500,
  },
  {
    id: 3,
    name: "Coffee Sachet",
    category: "Beverage",
    stock: 18,
    minimum: 20,
    unit: "pcs",
    price: 2000,
  },
  {
    id: 4,
    name: "Laundry Soap",
    category: "Household",
    stock: 42,
    minimum: 15,
    unit: "pcs",
    price: 7000,
  },
  {
    id: 5,
    name: "Cooking Oil",
    category: "Grocery",
    stock: 12,
    minimum: 15,
    unit: "bottle",
    price: 18000,
  },
];

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(initialProducts);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Menambahkan produk baru
  const addProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: Date.now(),
    };

    setProducts((currentProducts) => [
      product,
      ...currentProducts,
    ]);
  };

  // Menambahkan stok produk
  const stockIn = (productId, quantity) => {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === productId
          ? {
              ...product,
              stock: product.stock + quantity,
            }
          : product
      )
    );
  };

  // Mengurangi stok produk
  const stockOut = (productId, quantity) => {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === productId
          ? {
              ...product,
              stock: product.stock - quantity,
            }
          : product
      )
    );
  };

  // Menentukan halaman yang ditampilkan
  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard products={products} />;

      case "Produk":
        return (
          <Products
            products={products}
            onAddProduct={addProduct}
            search={search}
          />
        );

      case "Kategori":
        return <Categories products={products} />;

      case "Stok Masuk":
        return (
          <StockIn
            products={products}
            onStockIn={stockIn}
          />
        );

      case "Stok Keluar":
        return (
          <StockOut
            products={products}
            onStockOut={stockOut}
          />
        );

      case "Laporan":
        return <Reports products={products} />;

      default:
        return <Dashboard products={products} />;
    }
  };

  // Tampilkan Login jika belum login
  if (!isLoggedIn) {
    return (
      <Login
        onLogin={() => setIsLoggedIn(true)}
      />
    );
  }

  // Tampilkan Dashboard setelah login
  return (
    <DashboardLayout
      activePage={activePage}
      onNavigate={(page) => {
        setActivePage(page);
        setSearch("");
      }}
      search={search}
      onSearch={setSearch}
      onLogout={() => {
        setIsLoggedIn(false);
        setActivePage("Dashboard");
        setSearch("");
      }}
    >
      {renderPage()}
    </DashboardLayout>
  );
}
