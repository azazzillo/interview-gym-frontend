import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, BarChart2, ChevronRight } from "lucide-react";
import { Card, Badge, Spinner, EmptyState } from "../components/ui/Card";
import { interviewApi } from "../api/interview";

const levelColors = {
  junior: "success",
  middle: "warning",
  senior: "primary",
  lead: "danger",
};

export default function InterviewHistoryPage() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    interviewApi.getHistory()
      .then((data) => setSessions(data.sessions || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex-1 flex flex-col">

      {/* ── Header ── */}
      <div className="sticky top-0 z-20 bg-[var(--color-bg)]/90 backdrop-blur-md border-b border-[var(--color-border)] px-4 py-2.5 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-[var(--color-surface-2)] transition-colors"
        >
          <ArrowLeft size={15} className="text-[var(--color-text)]" />
        </button>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-[var(--color-accent)] inline-block" />
          <h1 className="font-display text-base font-bold text-[var(--color-text)] tracking-tight">История интервью</h1>
        </div>
        {sessions.length > 0 && (
          <span className="ml-auto text-xs font-semibold px-1.5 py-0.5 rounded-md bg-[var(--color-surface-2)] text-[var(--color-text-muted)]">
            {sessions.length}
          </span>
        )}
      </div>

      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full pb-20 md:pb-8">
        {loading && <div className="flex justify-center py-12"><Spinner size="lg" /></div>}

        {!loading && sessions.length === 0 && (
          <EmptyState
            icon="🎤"
            title="Нет пройденных интервью"
            description="Пройди своё первое интервью и получи обратную связь"
            action={
              <button onClick={() => navigate("/interview")}
                className="text-[var(--color-accent)] text-sm font-medium hover:underline">
                Начать интервью →
              </button>
            }
          />
        )}

        <div className="space-y-2">
          {sessions.map((s) => {
            const score = s.overall_score || s.score || 0;
            const level = s.level || "middle";
            const questions = s.questions_count || 0;
            const scoreColor = score >= 70 ? "text-[var(--color-success)]" : score >= 40 ? "text-[var(--color-warning)]" : "text-[var(--color-danger)]";
            const scoreBg = score >= 70 ? "bg-[var(--color-success)]/10" : score >= 40 ? "bg-[var(--color-warning)]/10" : "bg-[var(--color-danger)]/10";

            return (
              <Card key={s.id} hover onClick={() => navigate(`/interview/history/${s.id}`)}>
                <div className="p-3.5 flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${scoreBg}`}>
                    <span className={`font-display font-bold text-xs ${scoreColor}`}>{score}%</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="font-semibold text-sm text-[var(--color-text)] truncate">{s.vacancy}</p>
                      <Badge variant={levelColors[level] || "default"}>{level}</Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[var(--color-text-muted)]">
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        {new Date(s.created_at).toLocaleDateString("ru")}
                      </span>
                      <span className="flex items-center gap-1">
                        <BarChart2 size={10} />
                        {questions} вопросов
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-[var(--color-text-muted)] shrink-0" />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
