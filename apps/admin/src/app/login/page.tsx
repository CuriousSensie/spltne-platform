import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="narrow">
      <p className="brand" style={{ marginBottom: "1.5rem" }}>Spletne <span>Admin</span></p>
      <h1 style={{ marginBottom: "1.25rem" }}>Log in</h1>
      <LoginForm />
    </main>
  );
}
