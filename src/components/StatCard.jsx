
export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  accent = false,
}) {
  return (
    <div className={`stat-card ${accent ? "stat-card-accent" : ""}`}>
      <div className="stat-card-top">
        <span className="stat-title">{title}</span>

        {Icon && (
          <div className="stat-icon">
            <Icon size={20} />
          </div>
        )}
      </div>

      <h3>{value}</h3>
      <p>{description}</p>
    </div>
  );
}
