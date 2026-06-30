import { useNavigate } from "react-router-dom";
import { Trophy, RefreshCw, History, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Card";

function ScoreRing({ score }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 70 ? "var(--color-success)" : score >= 40 ? "var(--color-warning)" : "#EF4444";

  return (
    <div className="relative w-32 h-32">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--color-border)" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={radius} fill="none"
          stroke={color} strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s ease-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-bold text-[var(--color-text)]">{score}%</span>
        <span className="text-xs text-[var(--color-text-muted)]">готовность</span>
      </div>
    </div>
  );
}

export function InterviewResult({ result, onRestart }) {
  const navigate = useNavigate();
  const score = result?.overall_score || result?.score || 0;

  const levelLabel = score >= 70 ? "Отличная подготовка!" : score >= 40 ? "Есть куда расти" : "Нужно больше практики";
  const levelVariant = score >= 70 ? "success" : score >= 40 ? "warning" : "danger";

  return (
    <div className="max-w-lg mx-auto animate-slide-up">
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Trophy size={26} className="text-[var(--color-accent)]" />
          </div>
          <h2 className="font-display text-xl font-bold text-[var(--color-text)]">Результаты интервью</h2>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">{result?.vacancy} · {result?.level}</p>
        </div>

        {/* Score */}
        <div className="flex justify-center mb-8">
          <ScoreRing score={score} />
        </div>

        <div className="text-center mb-6">
          <Badge variant={levelVariant} className="text-sm px-4 py-1.5">{levelLabel}</Badge>
        </div>

        {/* Recommendations */}
        {result?.recommendations?.length > 0 && (
          <div className="space-y-2 mb-6">
            <h3 className="text-sm font-semibold text-[var(--color-text)] mb-3">Рекомендации:</h3>
            {result.recommendations.map((rec, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm text-[var(--color-text-muted)]">
                {score >= 70 ? (
                  <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle size={16} className="text-amber-500 mt-0.5 shrink-0" />
                )}
                <span>{rec}</span>
              </div>
            ))}
          </div>
        )}

        {/* Strong / Weak points */}
        {(result?.strong_points?.length > 0 || result?.weak_points?.length > 0) && (
          <div className="grid grid-cols-2 gap-3 mb-6">
            {result?.strong_points?.length > 0 && (
              <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-3">
                <p className="text-xs font-semibold text-green-600 mb-2">Сильные стороны</p>
                {result.strong_points.map((p, i) => (
                  <p key={i} className="text-xs text-[var(--color-text-muted)]">• {p}</p>
                ))}
              </div>
            )}
            {result?.weak_points?.length > 0 && (
              <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-3">
                <p className="text-xs font-semibold text-red-500 mb-2">Нужно улучшить</p>
                {result.weak_points.map((p, i) => (
                  <p key={i} className="text-xs text-[var(--color-text-muted)]">• {p}</p>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => navigate("/interview/history")}
            icon={<History size={16} />}
          >
            История
          </Button>
          <Button
            className="flex-1"
            onClick={onRestart}
            icon={<RefreshCw size={16} />}
          >
            Ещё раз
          </Button>
        </div>
      </div>
    </div>
  );
}
