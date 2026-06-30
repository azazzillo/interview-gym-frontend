import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, Sparkles } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/auth";
import { ThemeSwitcher } from "../components/ui/ThemeSwitcher";

export default function RegisterPage() {
  const [form, setForm] = useState({ full_name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = "Введи имя";
    if (!form.email) e.email = "Введи email";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Некорректный email";
    if (!form.password || form.password.length < 6) e.password = "Минимум 6 символов";
    if (form.password !== form.confirm) e.confirm = "Пароли не совпадают";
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
      const { full_name, email, password } = form;
      const data = await authApi.register({ full_name, email, password });
      login(data.user, data.access_token);
      navigate("/feed");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">

      <div className="flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[var(--color-accent)] flex items-center justify-center shadow-sm">
            <Sparkles size={13} className="text-white" />
          </div>
          <span className="font-display font-bold text-[var(--color-text)] tracking-tight">InterviewGym</span>
        </div>
        <ThemeSwitcher />
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/40 to-transparent" />

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm animate-slide-up">

          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-0.5 rounded-full bg-[var(--color-accent)]" />
              <span className="text-xs font-semibold text-[var(--color-accent)] uppercase tracking-widest">Регистрация</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-[var(--color-text)] leading-tight">
              Начни расти
            </h1>
            <p className="text-[var(--color-text-muted)] mt-1 text-sm">Создай аккаунт бесплатно</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Имя Фамилия" placeholder="Алия Нурова"
              value={form.full_name} onChange={(e) => set("full_name", e.target.value)}
              error={errors.full_name} icon={<User size={15} />} />
            <Input label="Email" type="email" placeholder="you@example.com"
              value={form.email} onChange={(e) => set("email", e.target.value)}
              error={errors.email} icon={<Mail size={15} />} />
            <Input label="Пароль" type="password" placeholder="Минимум 6 символов"
              value={form.password} onChange={(e) => set("password", e.target.value)}
              error={errors.password} icon={<Lock size={15} />} />
            <Input label="Подтверди пароль" type="password" placeholder="••••••••"
              value={form.confirm} onChange={(e) => set("confirm", e.target.value)}
              error={errors.confirm} icon={<Lock size={15} />} />

            {serverError && (
              <p className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
                {serverError}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full" loading={loading}>
              Создать аккаунт
            </Button>
          </form>

          <p className="text-center text-sm text-[var(--color-text-muted)] mt-6">
            Уже есть аккаунт?{" "}
            <Link to="/login" className="text-[var(--color-accent)] font-semibold hover:underline">
              Войти
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
