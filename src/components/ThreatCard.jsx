export default function ThreatCard({ title, count, severity }) {
  return (
    <div className={`card ${severity.toLowerCase()}`}>
      <h3>{title}</h3>
      <p className="count">{count}</p>
      <span className="severity">{severity}</span>
    </div>
  )
}