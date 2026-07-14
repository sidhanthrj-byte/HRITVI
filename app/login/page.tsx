export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <div className="login-wrap">
      <div className="login-card">
        <h1 style={{ margin: "0 0 4px", fontSize: 18 }}>HRITVI Pilot</h1>
        <p className="muted small" style={{ margin: "0 0 18px" }}>
          Enter the dashboard password to continue.
        </p>
        {error && (
          <p className="small" style={{ color: "var(--crit)", margin: "0 0 12px" }}>
            Wrong password — try again.
          </p>
        )}
        <form method="POST" action="/api/login">
          <label className="field">
            <span>Password</span>
            <input type="password" name="password" autoFocus required />
          </label>
          <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
            Unlock
          </button>
        </form>
      </div>
    </div>
  );
}
