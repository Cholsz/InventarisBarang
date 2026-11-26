
import { useState } from "react";
import { Plus, Package } from "lucide-react";

export default function Products({
  products,
  onAddProduct,
  search,
}) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "Umum",
    stock: "",
    minimum: "",
    unit: "pcs",
    price: "",
  });

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const updateForm = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || form.stock === "" || form.price === "") {
      alert("Nama, stok, dan harga harus diisi.");
      return;
    }

    onAddProduct({
      ...form,
      stock: Number(form.stock),
      minimum: Number(form.minimum || 0),
      price: Number(form.price),
    });

    setForm({
      name: "",
      category: "Umum",
      stock: "",
      minimum: "",
      unit: "pcs",
      price: "",
    });

    setShowForm(false);
  };

  const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="page-stack">
      <div className="page-toolbar">
        <div>
          <p className="eyebrow">INVENTORY</p>
          <h1>Product catalog</h1>
          <p className="page-description">
            Manage your products and keep stock information up to date.
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          Add product
        </button>
      </div>

      {showForm && (
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <div className="panel-heading">
            <div>
              <h3>Add new product</h3>
              <p>Enter product information below.</p>
            </div>
          </div>

          <div className="form-grid">
            <label className="field">
              Product name
              <input
                name="name"
                value={form.name}
                onChange={updateForm}
                placeholder="Example: Mineral water"
              />
            </label>

            <label className="field">
              Category
              <input
                name="category"
                value={form.category}
                onChange={updateForm}
                placeholder="Example: Beverage"
              />
            </label>

            <label className="field">
              Stock quantity
              <input
                name="stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={updateForm}
                placeholder="0"
              />
            </label>

            <label className="field">
              Minimum stock
              <input
                name="minimum"
                type="number"
                min="0"
                value={form.minimum}
                onChange={updateForm}
                placeholder="0"
              />
            </label>

            <label className="field">
              Unit
              <input
                name="unit"
                value={form.unit}
                onChange={updateForm}
                placeholder="pcs"
              />
            </label>

            <label className="field">
              Price
              <input
                name="price"
                type="number"
                min="0"
                value={form.price}
                onChange={updateForm}
                placeholder="0"
              />
            </label>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save product
            </button>
          </div>
        </form>
      )}

      <div className="panel table-panel">
        <div className="panel-heading">
          <div>
            <h3>All products</h3>
            <p>{filteredProducts.length} products found</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>STOCK</th>
                <th>PRICE</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => {
                const isLow = product.stock <= product.minimum;

                return (
                  <tr key={product.id}>
                    <td>
                      <div className="table-product">
                        <div className="product-symbol">
                          <Package size={17} />
                        </div>
                        <div>
                          <strong>{product.name}</strong>
                          <p>SKU-{String(product.id).padStart(4, "0")}</p>
                        </div>
                      </div>
                    </td>
                    <td>{product.category}</td>
                    <td>
                      {product.stock} {product.unit}
                    </td>
                    <td>{formatRupiah(product.price)}</td>
                    <td>
                      <span className={`status-pill ${isLow ? "danger" : "good"}`}>
                        {isLow ? "Low stock" : "In stock"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <p className="empty-state">No products match your search.</p>
          )}
        </div>
      </div>
    </div>
  );
}
