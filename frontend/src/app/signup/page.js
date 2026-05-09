"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "components/ui/Input";
import Button from "components/ui/Button";
import { api } from "services/api";
import { useAuth } from "hooks/useAuth";

export default function SignupPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const session = await api.register(form);
      login(session);
      router.push("/dashboard");
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create Account</h1>
        <Input label="Full Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        <Input label="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        <Input
          label="Password"
          type="password"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
        />
        {error ? <p className="error-text">{error}</p> : null}
        <div className="auth-card-actions">
          <Button type="submit" disabled={loading} className="auth-submit-button">
            {loading ? "Creating..." : "Create Account"}
          </Button>
          <Link href="/login" className="button button-secondary auth-switch-button">
            Login
          </Link>
        </div>
      </form>
    </main>
  );
}
