
import { useState } from "react";
import { ArrowDownToLine } from "lucide-react";

export default function StockIn({ products, onStockIn }) {
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!productId || Number(quantity) <= 0) {
      alert("Pilih produk dan masukkan jumlah stok.");
      return;
    }

    onStockIn(Number(productId), Number(quantity), note);

    setProductId("");
    setQuantity("");
    setNote("");
  };

  return (
    <div className="page-stack">
      <div className="page-toolbar">
        <div>
          <p className="eyebrow">STOCK MOVEMENT</p>
          <h1>Stock in</h1>
          <p className="page-description">
            Record new stock received by your store.
          </p>
        </div>
      </div>

      <form className="panel form-panel movement-panel" onSubmit={handleSubmit}>
        <div className="movement-heading">
          <div className="movement-icon incoming">
            <ArrowDownToLine size={22} />
          </div>
          <div>
            <h3>Receive inventory</h3>
            <p>Stock quantity will be added to the selected product.</p>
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
                {product.name} — current stock: {product.stock}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          Quantity received
          <input
            type="number"
            min="1"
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
            placeholder="Example: New supplier delivery"
          />
        </label>

        <button className="btn-primary" type="submit">
          Confirm stock in
        </button>
      </form>
    </div>
  );
}
