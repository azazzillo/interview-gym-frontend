import { useState, useEffect, useCallback } from "react";
import { Plus, Wand2 } from "lucide-react";
import { TaskCard } from "../components/tasks/TaskCard";
import { Button } from "../components/ui/Button";
import { Spinner, EmptyState } from "../components/ui/Card";
import { Modal } from "../components/ui/Modal";
import { Input, Select } from "../components/ui/Input";
import { tasksApi } from "../api/tasks";

const LEVELS = ["junior", "middle", "senior", "lead"];

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generateOpen, setGenerateOpen] = useState(false);
  const [genForm, setGenForm] = useState({ vacancy: "", level: "middle", topic: "" });
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState("");

  const fetchTasks = useCallback(async () => {
    try {
      const data = await tasksApi.getTasks();
      setTasks(data.tasks || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleGenerate = async () => {
    if (!genForm.vacancy.trim()) { setGenError("Укажи вакансию"); return; }
    setGenerating(true);
    setGenError("");
    try {
      const { task } = await tasksApi.generateTask(genForm);
      setTasks((prev) => [task, ...prev]);
      setGenerateOpen(false);
      setGenForm({ vacancy: "", level: "middle", topic: "" });
    } catch (e) {
      setGenError(e.message);
    } finally {
      setGenerating(false);
    }
  };

  const updateTask = (updated) => {
    setTasks((prev) => prev.map((t) => (t.id === updated.task?.id ? updated.task : t)));
  };

  const set = (key, val) => setGenForm((p) => ({ ...p, [key]: val }));

  return (
    <div className="flex-1 flex flex-col">

      {/* ── Header ── */}
      <div className="sticky top-0 z-20 bg-[var(--color-bg)]/90 backdrop-blur-md border-b border-[var(--color-border)] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-[var(--color-accent-2)] inline-block" />
          <h1 className="font-display text-base font-bold text-[var(--color-text)] tracking-tight">Задания</h1>
          {tasks.length > 0 && (
            <span className="ml-1 text-xs font-semibold px-1.5 py-0.5 rounded-md bg-[var(--color-accent-bg)] text-[var(--color-accent)]">
              {tasks.length}
            </span>
          )}
        </div>
        <Button size="sm" onClick={() => setGenerateOpen(true)} icon={<Wand2 size={14} />}>
          Создать
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 max-w-2xl mx-auto w-full pb-20 md:pb-8 space-y-3">
        {loading && <div className="flex justify-center py-12"><Spinner size="lg" /></div>}

        {!loading && tasks.length === 0 && (
          <EmptyState
            icon="📋"
            title="Заданий пока нет"
            description="Сгенерируй первое задание по своей вакансии"
            action={
              <Button onClick={() => setGenerateOpen(true)} icon={<Plus size={16} />}>
                Создать задание
              </Button>
            }
          />
        )}

        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onUpdate={updateTask} />
        ))}

        {tasks.length > 0 && (
          <div className="flex justify-center pt-1 pb-2">
            <button
              onClick={() => setGenerateOpen(true)}
              className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent)] flex items-center gap-1.5 transition-colors"
            >
              <Wand2 size={13} />
              Сгенерировать ещё
            </button>
          </div>
        )}
      </div>

      {/* ── Modal ── */}
      <Modal open={generateOpen} onClose={() => setGenerateOpen(false)} title="Сгенерировать задание">
        <div className="space-y-4">
          <div className="p-3 bg-[var(--color-accent-bg)] border border-[var(--color-accent)]/20 rounded-xl">
            <p className="text-sm text-[var(--color-text-muted)]">
              🤖 AI создаст тестовое задание по твоей вакансии. После выполнения — отправь на проверку и получи фидбэк.
            </p>
          </div>
          <Input label="Вакансия" placeholder="Frontend Developer, Backend Engineer..."
            value={genForm.vacancy} onChange={(e) => set("vacancy", e.target.value)} error={genError} />
          <Select label="Уровень" value={genForm.level} onChange={(e) => set("level", e.target.value)}>
            {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
          </Select>
          <Input label="Тема (необязательно)" placeholder="Например: React, SQL, System Design..."
            value={genForm.topic} onChange={(e) => set("topic", e.target.value)} />
          <Button className="w-full" onClick={handleGenerate} loading={generating} icon={<Wand2 size={16} />}>
            {generating ? "Генерирую..." : "Создать задание"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
