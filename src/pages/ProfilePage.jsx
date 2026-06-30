import { useState, useRef } from "react";
import { Camera, Save, Plus, X } from "lucide-react";
import { Avatar, Badge, Spinner } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import { profileApi } from "../api/profile";

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    bio: user?.bio || "",
  });
  const [vacancies, setVacancies] = useState(user?.vacancies || []);
  const [newVacancy, setNewVacancy] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const avatarInputRef = useRef(null);

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const handleSave = async () => {
    const e = {};
    if (!form.name.trim()) e.name = "Введи имя";
    if (!form.email) e.email = "Введи email";
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setSaving(true);
    try {
      const updated = await profileApi.updateProfile({ ...form, vacancies });
      updateUser(updated.user || updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      const { avatar_url } = await profileApi.uploadAvatar(formData);
      updateUser({ avatar_url });
    } catch (err) {
      alert(err.message);
    } finally {
      setUploadingAvatar(false);
    }
  };

  const addVacancy = () => {
    if (newVacancy.trim() && !vacancies.includes(newVacancy.trim())) {
      setVacancies((prev) => [...prev, newVacancy.trim()]);
      setNewVacancy("");
    }
  };

  const removeVacancy = (v) => setVacancies((prev) => prev.filter((x) => x !== v));

  return (
    <div className="flex-1 flex flex-col">

      {/* ── Header ── */}
      <div className="sticky top-0 z-20 bg-[var(--color-bg)]/90 backdrop-blur-md border-b border-[var(--color-border)] px-4 py-2.5 flex items-center gap-2">
        <span className="w-1.5 h-5 rounded-full bg-[var(--color-success)] inline-block" />
        <h1 className="font-display text-base font-bold text-[var(--color-text)] tracking-tight">Профиль</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 max-w-lg mx-auto w-full pb-20 md:pb-8 space-y-5">

        {/* Avatar */}
        <div className="flex items-center gap-4 p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
          <div className="relative shrink-0">
            {uploadingAvatar ? (
              <div className="w-16 h-16 rounded-2xl bg-[var(--color-surface-2)] flex items-center justify-center">
                <Spinner size="md" />
              </div>
            ) : (
              <Avatar src={user?.avatar_url} name={user?.name} size="xl" />
            )}
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center shadow-md hover:opacity-90 transition-opacity"
            >
              <Camera size={11} />
            </button>
            <input ref={avatarInputRef} type="file" accept="image/*" className="hidden"
              onChange={handleAvatarUpload} />
          </div>
          <div>
            <p className="font-display font-bold text-[var(--color-text)] text-lg leading-tight">{user?.full_name || user?.name}</p>
            <p className="text-sm text-[var(--color-text-muted)]">{user?.email}</p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5 space-y-4">
          <h2 className="font-display font-semibold text-sm text-[var(--color-text-muted)] uppercase tracking-widest">
            Личные данные
          </h2>
          <Input label="Имя" value={form.name} onChange={(e) => set("name", e.target.value)} error={errors.name} />
          <Input label="Email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
          <Input label="О себе" placeholder="Расскажи коротко о себе..." value={form.bio} onChange={(e) => set("bio", e.target.value)} />
        </div>

        {/* Vacancies */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5 space-y-4">
          <div>
            <h2 className="font-display font-semibold text-sm text-[var(--color-text-muted)] uppercase tracking-widest">
              Желаемые вакансии
            </h2>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">
              На основе этих вакансий генерируются интервью и задания
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {vacancies.map((v) => (
              <div key={v} className="flex items-center gap-1.5 bg-[var(--color-accent-bg)] text-[var(--color-accent)] rounded-lg px-2.5 py-1 text-sm font-medium border border-[var(--color-accent)]/20">
                {v}
                <button onClick={() => removeVacancy(v)} className="hover:opacity-60 transition-opacity">
                  <X size={11} />
                </button>
              </div>
            ))}
            {vacancies.length === 0 && (
              <p className="text-sm text-[var(--color-text-muted)]">Пока нет вакансий</p>
            )}
          </div>

          <div className="flex gap-2">
            <Input placeholder="Добавь вакансию..." value={newVacancy}
              onChange={(e) => setNewVacancy(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addVacancy()}
              className="flex-1" />
            <Button variant="secondary" onClick={addVacancy} icon={<Plus size={14} />} className="shrink-0">
              Добавить
            </Button>
          </div>
        </div>

        {success && (
          <p className="text-center text-sm text-[var(--color-success)] font-medium animate-fade-in">
            ✓ Сохранено!
          </p>
        )}
        <Button size="lg" className="w-full" onClick={handleSave} loading={saving} icon={<Save size={15} />}>
          Сохранить изменения
        </Button>
      </div>
    </div>
  );
}
