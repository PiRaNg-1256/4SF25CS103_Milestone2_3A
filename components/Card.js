export default function Card({ title, children, className = "" }) {
  return (
    <section className={`rounded-xl border border-stone-200 bg-white p-5 ${className}`}>
      {title && <h2 className="mb-3 text-sm font-medium text-stone-500">{title}</h2>}
      {children}
    </section>
  );
}
