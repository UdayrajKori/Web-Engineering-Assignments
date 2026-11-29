import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    await login(email);
    navigate("/profile");
  };

  return (
    <section className="flex min-h-[70vh] items-center justify-center py-10">
      <Card className="w-full max-w-md space-y-8 p-6 sm:p-8">
        {/* Login Heading */}
        <div className="space-y-3 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-3xl text-primary-contrast">
            👤
          </div>

          <h1 className="text-3xl font-bold text-fg">Welcome Back!</h1>

          <p className="text-muted">Enter your email address to continue.</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-fg"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="w-full rounded-card border border-line bg-bg px-4 py-3 text-fg placeholder:text-muted outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <Button type="submit" className="w-full py-3 cursor-pointer">
            Login
          </Button>
        </form>

        <p className="text-center text-xs text-muted">
          Frontend Lab · User Authentication
        </p>
      </Card>
    </section>
  );
}
