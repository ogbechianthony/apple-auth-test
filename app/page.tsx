export default function Home() {
  return (
    <main style={{ padding: 40 }}>
      <h1>Apple Sign In Test</h1>

      <a href="/api/auth/apple">
        <button>Sign in with Apple</button>
      </a>
    </main>
  );
}
