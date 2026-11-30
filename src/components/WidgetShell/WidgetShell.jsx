export default function WidgetShell({ title, subtitle, children }) {
  return (
    <section className="widget">
      <header className="widget__header">
        <h2 className="widget__title">{title}</h2>
        {subtitle && <p className="widget__subtitle">{subtitle}</p>}
      </header>
      <div className="widget__body">{children}</div>
    </section>
  );
}