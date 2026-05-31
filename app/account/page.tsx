export default function AccountPage() {
  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Account</div>
        <h1 className="headline">Client <em>portal</em></h1>
        <p className="muted">Sign in to manage briefs, orders, and saved work.</p>
      </div>
      <div className="container">
        <form className="collection-card form-grid">
          <div className="form-row">
            <input type="text" placeholder="First name" required />
            <input type="text" placeholder="Last name" required />
          </div>
          <input type="email" placeholder="Email address" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" className="btn primary">
            Sign In
          </button>
        </form>
      </div>
    </section>
  );
}
