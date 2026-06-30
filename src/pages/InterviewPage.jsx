import { useState } from "react";
import { InterviewSetup } from "../components/interview/InterviewSetup";
import { InterviewSession } from "../components/interview/InterviewSession";
import { InterviewResult } from "../components/interview/InterviewResult";
import { interviewApi } from "../api/interview";

const STEPS = { SETUP: "setup", SESSION: "session", RESULT: "result" };

export default function InterviewPage() {
  const [step, setStep] = useState(STEPS.SETUP);
  const [session, setSession] = useState(null);
  const [result, setResult] = useState(null);
  const [startLoading, setStartLoading] = useState(false);

  const handleStart = async (params) => {
    setStartLoading(true);
    try {
      const data = await interviewApi.startSession(params);
      setSession(data);
      setStep(STEPS.SESSION);
    } catch (e) {
      alert(e.message);
    } finally {
      setStartLoading(false);
    }
  };

  const handleFinish = (res) => { setResult(res); setStep(STEPS.RESULT); };
  const handleRestart = () => { setStep(STEPS.SETUP); setSession(null); setResult(null); };

  const stepLabel = { setup: "Настройка", session: "В процессе", result: "Результат" }[step];

  return (
    <div className="flex-1 flex flex-col">

      {/* ── Header ── */}
      <div className="sticky top-0 z-20 bg-[var(--color-bg)]/90 backdrop-blur-md border-b border-[var(--color-border)] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-[var(--color-accent-2)] inline-block" />
          <h1 className="font-display text-base font-bold text-[var(--color-text)] tracking-tight">Интервью</h1>
        </div>
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[var(--color-surface-2)] text-[var(--color-text-muted)] border border-[var(--color-border)]">
          {stepLabel}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 pb-20 md:pb-8">
        {step === STEPS.SETUP && <InterviewSetup onStart={handleStart} loading={startLoading} />}
        {step === STEPS.SESSION && session && <InterviewSession session={session} onFinish={handleFinish} />}
        {step === STEPS.RESULT && result && <InterviewResult result={result} onRestart={handleRestart} />}
      </div>
    </div>
  );
}
