import { useState } from "react";
import { Button } from "../ui/Button";
import { Input, Select } from "../ui/Input";
import { Briefcase, BarChart2, Globe } from "lucide-react";

const LEVELS = [
  { value: "junior", label: "Junior" },
  { value: "middle", label: "Middle" },
  { value: "senior", label: "Senior" },
  { value: "lead", label: "Lead" },
];

const LANGUAGES = [
  { value: "ru", label: "🇷🇺 Русский" },
  { value: "en", label: "🇬🇧 English" },
];

const QUESTION_COUNTS = [5, 7, 10, 15];

export function InterviewSetup({ onStart, loading }) {
  const [form, setForm] = useState({
    vacancy: "",
    level: "middle",
    language: "ru",
    question_count: 7,
  });
  const [error, setError] = useState("");

  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleStart = () => {
    if (!form.vacancy.trim()) {
      setError("Укажи желаемую вакансию");
      return;
    }

    setError("");

    onStart({
      vacancy: form.vacancy,
      level: form.level,
      language: form.language,
      question_count: form.question_count,
    });
  };

  return (
    <div className="max-w-lg mx-auto animate-slide-up">
      <div className="mb-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[var(--color-accent)]/10 flex items-center justify-center mx-auto mb-4">
          <Briefcase size={28} className="text-[var(--color-accent)]" />
        </div>
        <h1 className="font-display text-2xl font-bold text-[var(--color-text)]">Пройти интервью</h1>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">
          AI-интервьюер задаст тебе вопросы и даст обратную связь
        </p>
      </div>

      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 space-y-4">
        <Input
          label="Вакансия"
          placeholder="Например: Frontend Developer, Product Manager..."
          value={form.vacancy}
          onChange={(e) => set("vacancy", e.target.value)}
          error={error}
          icon={<Briefcase size={16} />}
        />

        <Select
          label="Уровень"
          value={form.level}
          onChange={(e) => set("level", e.target.value)}
          icon={<BarChart2 size={16} />}
        >
          {LEVELS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </Select>

        <Select
          label="Язык интервью"
          value={form.language}
          onChange={(e) => set("language", e.target.value)}
          icon={<Globe size={16} />}
        >
          {LANGUAGES.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </Select>

        {/* Количество вопросов */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[var(--color-text)]">
            Количество вопросов
          </label>
          <div className="flex gap-2">
            {QUESTION_COUNTS.map((n) => (
              <button
                key={n}
                onClick={() => set("question_count", n)}
                className={`
                  flex-1 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${form.question_count === n
                    ? "bg-[var(--color-accent)] text-white"
                    : "bg-[var(--color-surface-2)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  }
                `}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <Button
          size="lg"
          className="w-full mt-2"
          onClick={handleStart}
          loading={loading}
        >
          Начать интервью
        </Button>
      </div>
    </div>
  );
}
