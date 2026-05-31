export default function ContactPage() {
  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Contact</div>
        <h1 className="headline">Begin a <em>brief</em></h1>
        <p className="muted">Tell us about your next launch, campaign, or editorial drop.</p>
      </div>
      <div className="container">
        <form className="collection-card form-grid">
          <div className="form-row">
            <input type="text" placeholder="Brand name" required />
            <input type="text" placeholder="Contact person" required />
          </div>
          <input type="email" placeholder="Email address" required />
          <textarea placeholder="Project overview" required></textarea>
          <button type="submit" className="btn primary">
            Send Brief
          </button>
        </form>
      </div>
    </section>
  );
}
