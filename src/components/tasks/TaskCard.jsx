import { useState } from "react";
import { Clock, ChevronDown, ChevronUp, Send, CheckCircle, GitBranch } from "lucide-react";
import { Card, Badge } from "../ui/Card";
import { Button } from "../ui/Button";
import { Textarea } from "../ui/Input";
import { tasksApi } from "../../api/tasks";

const STATUS_CONFIG = {
  pending: { label: "Не начато", variant: "default" },
  in_progress: { label: "В процессе", variant: "warning" },
  submitted: { label: "На проверке", variant: "primary" },
  passed: { label: "Сдано", variant: "success" },
  failed: { label: "Не сдано", variant: "danger" },
};

export function TaskCard({ task, onUpdate }) {
  const [expanded, setExpanded] = useState(false);
  const [solution, setSolution] = useState(task.solution || "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const status = STATUS_CONFIG[task.status] || STATUS_CONFIG.pending;

  const handleSubmit = async () => {
    if (!solution.trim()) {
      setError("Введи решение");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const result = await tasksApi.submitTask(task.id, { solution });
      onUpdate?.(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const canSubmit = ["pending", "in_progress"].includes(task.status);

  // Извлекаем GitHub-ссылку из решения
  const githubMatch = task.solution?.match(/https?:\/\/github\.com\/\S+/);
  const githubUrl = githubMatch ? githubMatch[0] : null;
  const githubShort = task.solution?.match(/https?:\/\/github\.com\/([^/]+\/[^/\s]+)/)?.[1];

  return (
    <Card hover className="overflow-visible">
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant={status.variant}>{status.label}</Badge>
              {task.level && <Badge variant="default">{task.level}</Badge>}
            </div>
            <h3 className="font-semibold text-[var(--color-text)] leading-snug">{task.title}</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-0.5">{task.vacancy}</p>
          </div>
          {task.score != null && (
            <div className="shrink-0 w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex flex-col items-center justify-center">
              <span className="font-display font-bold text-[var(--color-accent)] text-sm">{task.score}%</span>
            </div>
          )}
        </div>

        {/* Meta */}
        {task.deadline && (
          <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] mb-3">
            <Clock size={13} />
            <span>Дедлайн: {new Date(task.deadline).toLocaleDateString("ru")}</span>
          </div>
        )}

        {/* Expand toggle */}
        <button
          className="flex items-center gap-1 text-sm text-[var(--color-accent)] hover:opacity-80 transition-opacity"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          {expanded ? "Скрыть" : "Показать задание"}
        </button>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-[var(--color-border)] px-5 pb-5 pt-4 space-y-4">
          {/* Task description */}
          <div>
            <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide mb-2">
              Описание задания
            </h4>
            <p className="text-sm text-[var(--color-text)] leading-relaxed whitespace-pre-wrap">
              {task.description}
            </p>
          </div>

          {/* Requirements */}
          {task.requirements?.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide mb-2">
                Требования
              </h4>
              <ul className="space-y-1">
                {task.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <CheckCircle size={14} className="text-[var(--color-accent)] mt-0.5 shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Repo link */}
          {githubUrl && (
            <div className="flex items-center gap-2 p-3 bg-[var(--color-surface-2)] rounded-xl">
              <GitBranch size={15} className="text-[var(--color-text-muted)] shrink-0" />
              <span className="text-xs text-[var(--color-text-muted)]">Репозиторий:</span>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--color-accent)] hover:underline truncate"
              >
                {githubShort || githubUrl}
              </a>
            </div>
          )}

          {/* Feedback after check */}
          {task.feedback && (
            <div className="bg-[var(--color-surface-2)] rounded-xl p-4">
              <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide mb-2">
                Обратная связь
              </h4>
              <p className="text-sm text-[var(--color-text)] leading-relaxed whitespace-pre-wrap">
                {task.feedback}
              </p>
            </div>
          )}

          {/* Submit solution */}
          {canSubmit && (
            <div className="space-y-3">
              <Textarea
                label="Твоё решение"
                placeholder="Опиши своё решение, приложи ссылку на репо или напиши код..."
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                error={error}
              />
              <Button
                onClick={handleSubmit}
                loading={submitting}
                icon={<Send size={15} />}
              >
                Отправить на проверку
              </Button>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
