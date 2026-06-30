import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Sparkles } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/auth";
import { ThemeSwitcher } from "../components/ui/ThemeSwitcher";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const validate = () => {
    const e = {};
    if (!form.email) e.email = "Введи email";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Некорректный email";
    if (!form.password) e.password = "Введи пароль";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setServerError("");
    try {
      const data = await authApi.login(form);
      if (data?.user && data?.access_token) {
        login(data.user, data.access_token);
        navigate("/feed");
      }
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">

      {/* Top bar */}
      <div className="flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[var(--color-accent)] flex items-center justify-center shadow-sm">
            <Sparkles size={13} className="text-white" />
          </div>
          <span className="font-display font-bold text-[var(--color-text)] tracking-tight">InterviewGym</span>
        </div>
        <ThemeSwitcher />
      </div>

      {/* Decorative accent bar */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/40 to-transparent" />

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm animate-slide-up">

          {/* Heading */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-0.5 rounded-full bg-[var(--color-accent)]" />
              <span className="text-xs font-semibold text-[var(--color-accent)] uppercase tracking-widest">Вход</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-[var(--color-text)] leading-tight">
              С возвращением
            </h1>
            <p className="text-[var(--color-text-muted)] mt-1 text-sm">Войди в свой аккаунт</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email" type="email" placeholder="you@example.com"
              value={form.email} onChange={(e) => set("email", e.target.value)}
              error={errors.email} icon={<Mail size={15} />} />
            <Input label="Пароль" type="password" placeholder="••••••••"
              value={form.password} onChange={(e) => set("password", e.target.value)}
              error={errors.password} icon={<Lock size={15} />} />

            {serverError && (
              <p className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
                {serverError}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full" loading={loading}>
              Войти
            </Button>
          </form>

          <p className="text-center text-sm text-[var(--color-text-muted)] mt-6">
            Нет аккаунта?{" "}
            <Link to="/register" className="text-[var(--color-accent)] font-semibold hover:underline">
              Зарегистрироваться
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
