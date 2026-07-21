function PageShell({ eyebrow, title, description, children }) {
  return (
    <main className="page-shell">
      <section className="page-header">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </section>
      {children}
    </main>
  )
}

export default PageShell
