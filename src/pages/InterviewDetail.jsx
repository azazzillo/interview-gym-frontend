import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";
import { Spinner } from "../components/ui/Card";
import { interviewApi } from "../api/interview";

export default function InterviewDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    interviewApi.getSession(id).then(setData);
  }, [id]);

  if (!data) {
    return <div className="flex justify-center py-16"><Spinner /></div>;
  }

  const score = data.report?.overall_score || 0;
  const scoreColor = score >= 70 ? "var(--color-success)" : score >= 40 ? "var(--color-warning)" : "var(--color-danger)";

  return (
    <div className="flex-1 flex flex-col">

      {/* ── Header ── */}
      <div className="sticky top-0 z-20 bg-[var(--color-bg)]/90 backdrop-blur-md border-b border-[var(--color-border)] px-4 py-2.5 flex items-center gap-3">
        <button onClick={() => navigate(-1)}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-[var(--color-surface-2)] transition-colors">
          <ArrowLeft size={15} className="text-[var(--color-text)]" />
        </button>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-[var(--color-accent)] inline-block" />
          <h1 className="font-display text-base font-bold text-[var(--color-text)] tracking-tight">Результат интервью</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 max-w-2xl mx-auto w-full pb-20 md:pb-8 space-y-4">

        {/* Score card */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5 flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: `color-mix(in srgb, ${scoreColor} 12%, transparent)` }}>
            <span className="font-display font-bold text-2xl" style={{ color: scoreColor }}>{score}%</span>
          </div>
          <div>
            <p className="font-display font-bold text-lg text-[var(--color-text)] leading-tight">{data.vacancy}</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Уровень: {data.level}</p>
          </div>
        </div>

        {/* Feedback */}
        {data.report?.feedback && (
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5">
            <h3 className="font-display font-semibold text-sm text-[var(--color-text-muted)] uppercase tracking-widest mb-3">Фидбэк</h3>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">{data.report.feedback}</p>
          </div>
        )}

        {/* Strong / Weak */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {data.report?.strong_points?.length > 0 && (
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={14} className="text-[var(--color-success)]" />
                <h3 className="font-display font-semibold text-sm text-[var(--color-success)] uppercase tracking-widest">Сильные стороны</h3>
              </div>
              <ul className="space-y-1.5">
                {data.report.strong_points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-[var(--color-success)] mt-0.5 shrink-0">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.report?.weak_points?.length > 0 && (
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingDown size={14} className="text-[var(--color-danger)]" />
                <h3 className="font-display font-semibold text-sm text-[var(--color-danger)] uppercase tracking-widest">Нужно улучшить</h3>
              </div>
              <ul className="space-y-1.5">
                {data.report.weak_points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-[var(--color-danger)] mt-0.5 shrink-0">→</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
