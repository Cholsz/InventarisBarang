
import { ChartNoAxesCombined, Package } from "lucide-react";

export default function Reports({ products }) {
  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const totalValue = products.reduce(
    (total, product) => total + product.stock * product.price,
    0
  );

  const lowStockProducts = products.filter(
    (product) => product.stock <= product.minimum
  );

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
          <p className="eyebrow">ANALYTICS</p>
          <h1>Inventory reports</h1>
          <p className="page-description">
            A summary of your current inventory condition.
          </p>
        </div>
      </div>

      <section className="report-summary">
        <div className="panel report-card">
          <div className="report-icon">
            <Package size={21} />
          </div>
          <p>Total products</p>
          <h2>{products.length}</h2>
        </div>

        <div className="panel report-card">
          <div className="report-icon">
            <ChartNoAxesCombined size={21} />
          </div>
          <p>Total stock units</p>
          <h2>{totalStock}</h2>
        </div>

        <div className="panel report-card">
          <div className="report-icon">
            <Package size={21} />
          </div>
          <p>Estimated stock value</p>
          <h2>{formatRupiah(totalValue)}</h2>
        </div>
      </section>

      <div className="panel table-panel">
        <div className="panel-heading">
          <div>
            <h3>Low stock report</h3>
            <p>Products that need replenishment</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>AVAILABLE</th>
                <th>MINIMUM</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {lowStockProducts.map((product) => (
                <tr key={product.id}>
                  <td><strong>{product.name}</strong></td>
                  <td>{product.category}</td>
                  <td>{product.stock} {product.unit}</td>
                  <td>{product.minimum} {product.unit}</td>
                  <td>
                    <span className="status-pill danger">Restock</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {lowStockProducts.length === 0 && (
            <p className="empty-state">No low stock products.</p>
          )}
        </div>
      </div>
    </div>
  );
}
