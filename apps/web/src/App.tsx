export default function App() {
  return (
    <main className="page-shell">
      <section className="welcome-panel" aria-labelledby="welcome-title">
        <div className="brand-mark" aria-hidden="true">M</div>
        <p className="eyebrow">MULTIBIZ · BUSINESS MANAGEMENT</p>
        <h1 id="welcome-title">Your businesses.<br />One clear view.</h1>
        <p className="intro">
          The foundation is in place. MultiBiz will bring business finances,
          payments and reporting together in one workspace.
        </p>
        <div className="status-row">
          <span className="status-dot" />
          Development environment initialized
        </div>
      </section>
      <footer>MultiBiz · V1 foundation</footer>
    </main>
  );
}
