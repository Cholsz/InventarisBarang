
import {
  Package,
  Boxes,
  AlertTriangle,
  Wallet,
  ArrowUpRight,
} from "lucide-react";
import StatCard from "../components/StatCard";

export default function Dashboard({ products }) {
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock),
    0
  );

  const lowStock = products.filter(
    (product) => product.stock <= product.minimum
  ).length;

  const totalValue = products.reduce(
    (total, product) =>
      total + Number(product.stock) * Number(product.price),
    0
  );

  const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="page-stack">
      <section className="welcome-section">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Good to see you again.</h1>
          <p>Here’s what’s happening with your inventory today.</p>
        </div>

        <div className="welcome-mark">
          <Boxes size={38} />
        </div>
      </section>

      <section className="stats-grid">
        <StatCard
          title="Total Products"
          value={totalProducts}
          description="Products registered"
          icon={Package}
        />

        <StatCard
          title="Total Stock"
          value={totalStock}
          description="Units available"
          icon={Boxes}
          accent
        />

        <StatCard
          title="Low Stock"
          value={lowStock}
          description="Need attention"
          icon={AlertTriangle}
        />

        <StatCard
          title="Stock Value"
          value={formatRupiah(totalValue)}
          description="Estimated inventory value"
          icon={Wallet}
        />
      </section>

      <section className="content-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Inventory overview</h3>
              <p>Current products in your store</p>
            </div>
            <span className="panel-tag">LIVE DATA</span>
          </div>

          <div className="inventory-list">
            {products.slice(0, 5).map((product) => {
              const percentage = Math.min(
                100,
                (product.stock / Math.max(product.minimum * 3, 1)) * 100
              );

              return (
                <div className="inventory-row" key={product.id}>
                  <div className="product-symbol">
                    <Package size={18} />
                  </div>

                  <div className="inventory-info">
                    <div className="inventory-title">
                      <strong>{product.name}</strong>
                      <span>{product.stock} {product.unit}</span>
                    </div>

                    <div className="progress-track">
                      <div
                        className={`progress-fill ${
                          product.stock <= product.minimum ? "warning" : ""
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            {products.length === 0 && (
              <p className="empty-state">No products added yet.</p>
            )}
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Restock reminders</h3>
              <p>Products below minimum stock</p>
            </div>
            <AlertTriangle size={20} className="warning-icon" />
          </div>

          <div className="reminder-list">
            {products
              .filter((product) => product.stock <= product.minimum)
              .map((product) => (
                <div className="reminder-item" key={product.id}>
                  <div>
                    <strong>{product.name}</strong>
                    <p>
                      Remaining {product.stock} {product.unit}
                    </p>
                  </div>
                  <span className="status-pill">Restock</span>
                </div>
              ))}

            {lowStock === 0 && (
              <div className="all-good">
                <div className="all-good-icon">
                  <ArrowUpRight size={20} />
                </div>
                <p>All products are above minimum stock.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
