
import { Tags } from "lucide-react";

export default function Categories({ products }) {
  const categories = [...new Set(
    products.map((product) => product.category || "Umum")
  )];

  return (
    <div className="page-stack">
      <div className="page-toolbar">
        <div>
          <p className="eyebrow">ORGANIZATION</p>
          <h1>Product categories</h1>
          <p className="page-description">
            Browse product groups in your inventory.
          </p>
        </div>
      </div>

      <div className="category-grid">
        {categories.map((category) => {
          const categoryProducts = products.filter(
            (product) => product.category === category
          );

          const totalStock = categoryProducts.reduce(
            (total, product) => total + product.stock,
            0
          );

          return (
            <div className="panel category-card" key={category}>
              <div className="category-icon">
                <Tags size={21} />
              </div>

              <h3>{category}</h3>
              <p>{categoryProducts.length} products</p>

              <div className="category-footer">
                <span>Total stock</span>
                <strong>{totalStock} units</strong>
              </div>
            </div>
          );
        })}

        {categories.length === 0 && (
          <div className="panel empty-state">
            No categories yet. Add a product first.
          </div>
        )}
      </div>
    </div>
  );
}
