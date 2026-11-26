
import { useState } from "react";
import { ArrowUpFromLine } from "lucide-react";

export default function StockOut({ products, onStockOut }) {
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");

  const selectedProduct = products.find(
    (product) => product.id === Number(productId)
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!productId || Number(quantity) <= 0) {
      alert("Pilih produk dan masukkan jumlah stok.");
      return;
    }

    if (Number(quantity) > selectedProduct.stock) {
      alert("Stok tidak mencukupi.");
      return;
    }

    onStockOut(Number(productId), Number(quantity), note);

    setProductId("");
    setQuantity("");
    setNote("");
  };

  return (
    <div className="page-stack">
      <div className="page-toolbar">
        <div>
          <p className="eyebrow">STOCK MOVEMENT</p>
          <h1>Stock out</h1>
          <p className="page-description">
            Record products leaving your inventory.
          </p>
        </div>
      </div>

      <form className="panel form-panel movement-panel" onSubmit={handleSubmit}>
        <div className="movement-heading">
          <div className="movement-icon outgoing">
            <ArrowUpFromLine size={22} />
          </div>
          <div>
            <h3>Issue inventory</h3>
            <p>Stock quantity will be deducted from the selected product.</p>
          </div>
        </div>

        <label className="field">
          Select product
          <select
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
          >
            <option value="">Choose a product</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} — available: {product.stock}
              </option>
            ))}
          </select>
        </label>

        {selectedProduct && (
          <div className="stock-available">
            Available stock: <strong>{selectedProduct.stock} {selectedProduct.unit}</strong>
          </div>
        )}

        <label className="field">
          Quantity issued
          <input
            type="number"
            min="1"
            max={selectedProduct?.stock || undefined}
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            placeholder="Enter quantity"
          />
        </label>

        <label className="field">
          Note
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Example: Sold to customer"
          />
        </label>

        <button className="btn-primary" type="submit">
          Confirm stock out
        </button>
      </form>
    </div>
  );
}
