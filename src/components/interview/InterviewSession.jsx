import { useState, useRef, useEffect, useCallback } from "react";
import { Mic, MicOff, StopCircle, ChevronRight } from "lucide-react";
import { Button } from "../ui/Button";
import { interviewApi } from "../../api/interview";

const STATES = {
  QUESTION: "question",    // AI задаёт вопрос
  RECORDING: "recording",  // Пользователь отвечает
  PROCESSING: "processing",// Обрабатываем ответ
  DONE: "done",            // Интервью завершено
};

export function InterviewSession({ session, onFinish }) {
  const [state, setState] = useState(STATES.QUESTION);
  const [currentQuestion, setCurrentQuestion] = useState(session.question);
  const [questionNum, setQuestionNum] = useState(1);
  const [totalQuestions] = useState(session.total_questions || 7);
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState("");

  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);

  const API_BASE =
    import.meta.env.VITE_API_URL ||
    "http://localhost:8080/api";

  const MEDIA_BASE = API_BASE.replace("/api", "");

  // Запуск камеры при монтировании
  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  // 🔊 autoplay первого вопроса
  useEffect(() => {
    if (!session?.audio_url) return;

    const audio = new Audio(
      `${MEDIA_BASE}${session.audio_url}`
    );

    const play = async () => {
      try {
        await audio.play();
      } catch (e) {
        console.log("autoplay blocked", e);
      }
    };

    play();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
        audio: true,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (e) {
      setError("Не удалось получить доступ к камере/микрофону");
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
  };

  const startRecording = async () => {
    try {
      const audioStream =
        await navigator.mediaDevices.getUserMedia({
          audio: true,
        });

      chunksRef.current = [];

      const recorder = new MediaRecorder(audioStream);

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.start();

      mediaRecorderRef.current = recorder;

      setState(STATES.RECORDING);
      setRecording(true);

    } catch (e) {
      console.error(e);
      setError("Ошибка записи аудио");
    }
  };

  const stopRecording = useCallback(() => {
    return new Promise((resolve) => {
      const recorder = mediaRecorderRef.current;

      if (!recorder || recorder.state !== "recording") {
        return resolve(null);
      }

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current);

        resolve(blob);

        recorder.stream
          ?.getTracks()
          .forEach((t) => t.stop());
      };

      recorder.stop();

      setRecording(false);
    });
  }, []);

  const handleAnswer = async () => {
  const audioBlob = await stopRecording();

  // ❌ сначала проверяем, потом PROCESSING
  if (!audioBlob || audioBlob.size === 0) {
    setError("Нет записи аудио");
    setState(STATES.QUESTION);
    return;
  }

  setState(STATES.PROCESSING);

  try {
    const formData = new FormData();
    formData.append("audio", audioBlob, "answer.webm");
    formData.append("session_id", session.session_id || session.sessionId);

    const sessionId = session?.session_id || session?.sessionId;

    const result = await interviewApi.sendAnswer(sessionId, formData);

    if (result.is_finished) {
      const finalResult = await interviewApi.finishSession(sessionId);

      stopCamera();
      onFinish(finalResult);
      return;
    }

    if (result.question) {
      setCurrentQuestion(result.question);

      if (result.audio_url) {
        const audio = new Audio(
          `${MEDIA_BASE}${result.audio_url}`
        );
        audio.play().catch(() => {});
      }

      setQuestionNum((prev) => {
        const next = prev + 1;
        return next > totalQuestions ? totalQuestions : next;
      });
      setState(STATES.QUESTION);
    }

  } catch (e) {
    setError(e.message);
    setState(STATES.QUESTION);
  }
};
  const handleFinishEarly = async () => {
    try {
      // останавливаем запись только если реально идет запись
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state === "recording"
      ) {
        await stopRecording();
      }

      stopCamera();

      const sessionId =
        session?.session_id || session?.sessionId;

      const result = await interviewApi.finishSession(sessionId);

      onFinish(result);

    } catch (e) {
      setError(e.message);
    }
  };

  const progress = (questionNum / totalQuestions) * 100;

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-[var(--color-text-muted)] mb-1.5">
          <span>Вопрос {questionNum} из {totalQuestions}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 bg-[var(--color-surface-2)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Camera feed */}
        <div className="relative aspect-[4/3] bg-[var(--color-surface-2)] rounded-2xl overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Recording indicator */}
          {recording && (
            <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 rounded-full px-2.5 py-1">
              <div className="w-2 h-2 rounded-full bg-red-500 record-pulse" />
              <span className="text-white text-xs font-medium">REC</span>
            </div>
          )}
          {/* Mic status */}
          <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center">
            {recording ? (
              <Mic size={16} className="text-green-400" />
            ) : (
              <MicOff size={16} className="text-[var(--color-text-muted)]" />
            )}
          </div>
        </div>

        {/* Question panel */}
        <div className="flex flex-col bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5">
          <div className="flex-1">
            <p className="text-xs font-medium text-[var(--color-accent)] uppercase tracking-wide mb-3">
              Вопрос от AI
            </p>
            <p className="text-[var(--color-text)] text-base leading-relaxed font-medium">
              {currentQuestion}
            </p>
          </div>

          {error && (
            <p className="text-xs text-red-500 mt-2">{error}</p>
          )}

          <div className="mt-4 space-y-2">
            {state === STATES.QUESTION && (
              <Button
                className="w-full"
                onClick={startRecording}
                icon={<Mic size={16} />}
              >
                Начать ответ
              </Button>
            )}

            {state === STATES.RECORDING && (
              <Button
                className="w-full"
                variant="danger"
                onClick={handleAnswer}
                icon={<ChevronRight size={16} />}
              >
                Готово, следующий вопрос
              </Button>
            )}

            {state === STATES.PROCESSING && (
              <Button className="w-full" loading>
                Обрабатываю...
              </Button>
            )}

            <Button
              variant="ghost"
              size="sm"
              className="w-full"
              onClick={handleFinishEarly}
              icon={<StopCircle size={14} />}
            >
              Завершить интервью
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
